# 🧠 BRAIN POWER CHALLENGE
### Think Sharper. Play Smarter. Beat the Challenge.

<p align="center">
  <b>An Interactive Brain Training & Puzzle-Solving Experience</b>
  <br/>
  Challenge your mind with logic, mathematics, patterns and deduction.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/Flask-Backend-000000?style=for-the-badge&logo=flask" />
  <img src="https://img.shields.io/badge/JavaScript-Frontend-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/HTML5-Structure-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Game_Levels-05-8B5CF6?style=flat-square" />
  <img src="https://img.shields.io/badge/Total_Puzzles-15-06B6D4?style=flat-square" />
  <img src="https://img.shields.io/badge/Responsive-Yes-22C55E?style=flat-square" />
  <img src="https://img.shields.io/badge/Status-Completed-22C55E?style=flat-square" />
</p>

---

## ✨ Welcome to Brain Power Challenge!

**Think you have a sharp mind? It's time to prove it!**

Brain Power Challenge is an interactive browser-based puzzle game designed to make logical thinking, mathematical reasoning, pattern recognition and problem-solving more exciting.

Step into a world of brain-teasing challenges, solve puzzles against the clock, build your winning streak, collect points and challenge yourself to complete all five levels.

Every puzzle is a new opportunity to think differently!

---

## 🎮 Enter the Challenge

<p align="center">
  <!-- Replace with your actual game screenshot -->
  <img src="screenshots/game-home.png" width="90%" alt="Brain Power Challenge game interface"/>
</p>

### 🏁 Your Mission

- 🧩 Solve 15 brain-teasing puzzles.
- 🚀 Progress through 5 difficulty levels.
- ⏱️ Beat the countdown timer.
- ⚡ Build your correct-answer streak.
- ⭐ Earn points for every correct answer.
- 🏆 Save your score and compete on the leaderboard.

---

## 🌟 Game Features

| Feature | Description |
|---|---|
| 🧠 Multiple Puzzle Categories | Number logic, quick math, word logic, deduction and more |
| 🎯 Five Game Levels | Progressively challenging levels |
| ⏳ Countdown Timer | Race against time to solve puzzles |
| ⭐ Dynamic Scoring | Earn points based on answers and remaining time |
| 🔥 Streak Tracking | Track consecutive correct answers |
| 🎉 Animated Feedback | Visual responses and confetti celebrations |
| 🏆 Leaderboard | Save scores and view top players |
| 📱 Responsive Interface | Play on desktop and mobile screens |

### 🧩 Explore the Puzzle Categories

**01. Number Logic**  
Discover hidden patterns and predict the next number.

**02. Quick Math**  
Test your calculation speed and mathematical thinking.

**03. Word Logic**  
Solve language-based reasoning challenges.

**04. Deduction & Odd One Out**  
Analyze information, identify differences and find logical answers.

---

## 🚀 The Five-Level Journey

| Level | Challenge | Experience |
|---|---|---|
| 01 | Warm-up | Start with simple puzzles |
| 02 | Pattern Seeker | Identify hidden patterns |
| 03 | Logic Explorer | Develop logical reasoning |
| 04 | Brain Master | Take on tougher challenges |
| 05 | Genius Mode | Push your thinking further |

**Can you make it to Genius Mode?**

---

## 🛠️ Technology Stack

| Technology | Role in the Project |
|---|---|
| Python | Backend programming |
| Flask | Web application framework and API |
| HTML5 | Web page structure |
| CSS3 | Visual design, animations and responsiveness |
| JavaScript | Game logic and user interactions |
| JSON | Local leaderboard data storage |
| Git & GitHub | Version control and project hosting |

---

## ⚙️ How It Works

The application follows a simple frontend-backend architecture.

```text
              PLAYER
                |
                v
       HTML + CSS INTERFACE
                |
                v
        JAVASCRIPT GAME LOGIC
                |
       Score / Timer / Puzzles
                |
                v
          FLASK BACKEND
                |
           REST API
                |
                v
           JSON STORAGE
                |
                v
        LEADERBOARD DISPLAY
```

### Backend API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Loads the game interface |
| GET | `/api/scores` | Retrieves top scores |
| POST | `/api/scores` | Saves player scores |

---

## 📸 Game Screenshots

Get a closer look at the gameplay.

<p align="center">
  <b>🏠 Game Interface</b>
  <br/>
  <img src="screenshots/game-home.png" width="85%" alt="Game home screen"/>
</p>

<p align="center">
  <b>🧩 Puzzle Challenge</b>
  <br/>
  <img src="screenshots/puzzle-screen.png" width="85%" alt="Puzzle screen"/>
</p>

<p align="center">
  <b>🏆 Results & Leaderboard</b>
  <br/>
  <img src="screenshots/leaderboard.png" width="85%" alt="Leaderboard screen"/>
</p>

---

## 💻 Installation & Setup

Follow these steps to run Brain Power Challenge locally.

### Prerequisites

- Python 3.10 or newer
- Git
- VS Code (recommended)
- A modern web browser

### Step 1: Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### Step 2: Navigate to the Project

```bash
cd Brain-Power-Challenge
```

### Step 3: Create a Virtual Environment

```bash
py -m venv .venv
```

### Step 4: Activate the Environment

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

### Step 5: Install Dependencies

```bash
python -m pip install -r requirements.txt
```

### Step 6: Run the Application

```bash
python app.py
```

### Step 7: Open in Your Browser

```text
http://127.0.0.1:5000
```

**That's it! Your Brain Power Challenge is ready. 🧠**

---

## 📁 Project Structure

```text
Brain-Power-Challenge/
│
├── app.py
│
├── requirements.txt
│
├── scores.json
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── game.js
│
├── screenshots/
│   ├── game-home.png
│   ├── puzzle-screen.png
│   └── leaderboard.png
│
└── README.md
```

*Note: `scores.json` is generated when the first score is saved. The screenshots folder is where you will add your actual game screenshots.*

---

## 🧪 Test Your Experience

- [ ] Game loads successfully.
- [ ] All five levels are accessible through progression.
- [ ] Correct answers increase the score.
- [ ] Incorrect answers display appropriate feedback.
- [ ] Countdown timer works correctly.
- [ ] Streak tracking updates correctly.
- [ ] Final results screen appears.
- [ ] Player scores are saved successfully.
- [ ] Leaderboard displays saved scores.
- [ ] Interface works on different screen sizes.

---

## 🔮 Future Enhancements

The project can be expanded with:

- 👤 User registration and authentication.
- 🌐 Global online leaderboard.
- 🗄️ Database integration using MySQL or MongoDB.
- 🎚️ Custom difficulty selection.
- 👥 Multiplayer challenge mode.
- 📊 Player performance analytics.
- 🧠 Additional puzzle categories.

---

## 🎯 Project Objective

The objective of Brain Power Challenge is to combine interactive web development with engaging puzzle-based gameplay while demonstrating practical skills in frontend development, backend integration, API development, JavaScript programming and data handling.

---

## 👩‍💻 Developer

**Developed with curiosity, creativity and code.**

Brain Power Challenge demonstrates the integration of Python Flask, JavaScript and modern web technologies to create an interactive gaming experience.

---

<p align="center">
  <b>🧠 THINK. SOLVE. CONQUER.</b>
  <br/>
  <i>Every puzzle makes you think. Every challenge makes you better.</i>
</p>

<p align="center">
  ⭐ If you enjoyed this project, consider giving the repository a star!
</p>
