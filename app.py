from flask import Flask, render_template, request, jsonify
from pathlib import Path
import json
from datetime import datetime, timezone

app = Flask(__name__)
SCORES_FILE = Path(__file__).with_name("scores.json")


def read_scores():
    if not SCORES_FILE.exists():
        return []
    try:
        return json.loads(SCORES_FILE.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return []


@app.get("/")
def home():
    return render_template("index.html")


@app.get("/api/scores")
def get_scores():
    scores = sorted(read_scores(), key=lambda item: item.get("score", 0), reverse=True)
    return jsonify(scores[:10])


@app.post("/api/scores")
def save_score():
    data = request.get_json(silent=True) or {}
    player = str(data.get("player", "Player")).strip()[:20] or "Player"

    try:
        score = int(data.get("score", 0))
        level = int(data.get("level", 1))
    except (TypeError, ValueError):
        return jsonify({"error": "Score and level must be whole numbers."}), 400

    # Basic validation to keep submitted values sensible.
    score = max(0, min(score, 100000))
    level = max(1, min(level, 5))

    scores = read_scores()
    scores.append({
        "player": player,
        "score": score,
        "level": level,
        "completed_at": datetime.now(timezone.utc).isoformat(timespec="seconds")
    })
    scores = sorted(scores, key=lambda item: item.get("score", 0), reverse=True)[:100]
    SCORES_FILE.write_text(json.dumps(scores, indent=2), encoding="utf-8")
    return jsonify({"saved": True, "top_scores": scores[:10]})


if __name__ == "__main__":
    app.run(debug=True)
