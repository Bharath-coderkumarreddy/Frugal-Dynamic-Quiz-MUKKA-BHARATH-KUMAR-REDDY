let index = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let timeLeft = 10;
let timer;

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

function loadQuestion() {
    document.getElementById("question").innerText = questions[index].q;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questions[index].options.forEach((opt, i) => {
        let btn = document.createElement("div");
        btn.className = "option";
        btn.innerText = opt;
        btn.onclick = () => selectOption(i);
        optionsDiv.appendChild(btn);
    });

    resetTimer();
}

function selectOption(i) {
    if (i === questions[index].answer) {
        score++;
        correct++;
    } else {
        wrong++;
    }
    nextQuestion();
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 10;
    document.getElementById("time").innerText = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;

        if (timeLeft === 0) {
            wrong++;
            nextQuestion();
        }
    }, 1000);
}

function nextQuestion() {
    index++;
    if (index < questions.length) {
        loadQuestion();
    } else {
        quizScreen.classList.add("hidden");
        resultScreen.classList.remove("hidden");

        document.getElementById("score").innerText = score;
        document.getElementById("correct").innerText = correct;
        document.getElementById("wrong").innerText = wrong;

        clearInterval(timer);
    }
}

startBtn.onclick = () => {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    loadQuestion();
};
