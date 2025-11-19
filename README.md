# Dynamic Quiz Application (Frugal Testing Assignment)

## Project Summary
A simple Dynamic Quiz Application built with HTML, CSS, and JavaScript. Features:
- Timed questions with countdown per question
- One-question-at-a-time UI
- Dynamic question loading from `questions.js`
- Final result screen showing score, correct and wrong counts

## Files
- `index.html` — main UI
- `styles.css` — styling
- `questions.js` — question bank (array of objects)
- `quiz.js` — quiz logic (timer, selection, scoring)
- `automation_quiz_test.py` — Selenium automation script to run the quiz and capture screenshots

## How to run (locally)
1. Open `index.html` in your browser (double-click or `file://` path).
2. Click **Start Quiz** to begin.
3. The quiz times out per question and moves to the next automatically.

## How to run Selenium automation
1. Install Python and pip.
2. Create & activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate   # or .\venv\Scripts\activate on Windows
   pip install selenium
