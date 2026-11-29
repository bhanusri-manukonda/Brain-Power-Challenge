# Brain Power Challenge 🧠

A browser-based puzzle game built with HTML, CSS, JavaScript, and Python Flask.

## Features
- Five levels with increasing difficulty
- Number patterns, quick math, word logic, and deduction puzzles
- Countdown timer, streaks, score, and progress
- Animated feedback and celebratory confetti
- Flask API and local JSON file for saving the top scores
- Responsive layout for desktop and mobile

## Requirements
- Python 3.10 or newer recommended
- VS Code
- A modern browser

## Run on Windows

Open this folder in VS Code. Open Terminal → New Terminal, then run:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

If PowerShell blocks activation, use this for the current terminal only:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

If `py` is not recognized, install Python from https://www.python.org/downloads/ and select **Add Python to PATH** during installation.

Then open http://127.0.0.1:5000 in your browser.

## Project structure

```text
brain_power_challenge/
├── app.py
├── requirements.txt
├── scores.json          # created after first saved score
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── game.js
```

## Test checklist
1. Load the home page and check the stats and level list.
2. Choose a correct answer and confirm the score increases.
3. Choose a wrong answer and confirm the correct answer is shown.
4. Let the timer reach zero and continue to the next puzzle.
5. Complete all 15 puzzles and verify the results screen appears.
6. Save a name and score; refresh the page and verify the leaderboard persists.
7. Resize the browser to test the responsive layout.

## Notes
- Scores are stored locally in `scores.json` on the computer running Flask. This is a mini-project, not a production leaderboard.
- Google Fonts are loaded from the internet; the game still works without them using fallback fonts.
- This project does not require a database server.
