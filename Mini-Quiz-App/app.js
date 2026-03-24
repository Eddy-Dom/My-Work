import { quizData } from "./modules/quizData.js";
import { QuizEngine } from "./modules/quizEngine.js";
import { Timer } from "./modules/timer.js";
import { showScreen, renderQuestion, getSelected, clearSelection } from "./modules/ui.js";

let engine, timer;

const correctSound = new Audio("sounds/correct.mp3");
const wrongSound = new Audio("sounds/wrong.mp3");

const durations = {
    easy: 300,
    medium: 420,
    hard: 600
};

window.startQuiz = function(level){
    engine = new QuizEngine(quizData[level]);

    showScreen("quizScreen");

    timer = new Timer(
        durations[level],
        endQuiz,
        updateTimerUI
    );
    timer.start();

    loadQuestion();
};

function loadQuestion(){
    const q = engine.getCurrentQuestion();
    renderQuestion(q, engine.index, engine.data.length);
}

document.getElementById("nextBtn").onclick = () => {
    const selected = getSelected();
    if(!selected) return;

    const correct = engine.getCurrentQuestion().answer;

    if(selected === correct){
        correctSound.play();
    } else {
        wrongSound.play();
    }

    engine.answerQuestion(selected);
    clearSelection();

    if(engine.isFinished()){
        endQuiz();
    } else {
        loadQuestion();
    }
};

function updateTimerUI(time){
    const min = Math.floor(time/60);
    const sec = time%60;
    document.getElementById("timer").innerText =
        `${min}:${sec.toString().padStart(2,'0')}`;
}

function endQuiz(){
    timer.stop();

    showScreen("resultScreen");

    const percent = engine.getScorePercent();
    document.getElementById("scoreText").innerText =
        `Score: ${engine.score}/${engine.data.length} (${percent}%)`;

    const review = document.getElementById("review");
    review.innerHTML = "";

    engine.answers.forEach(ans => {
        const div = document.createElement("div");

        div.innerHTML = `
            <p>${ans.question}</p>
            <p>Your Answer: ${ans.selected}</p>
            ${!ans.isCorrect ? `<p class="correct">Correct: ${ans.correct}</p>` : ""}
        `;

        review.appendChild(div);
    });

    saveHighScore(percent);
}

function saveHighScore(score){
    const high = localStorage.getItem("highScore") || 0;
    if(score > high){
        localStorage.setItem("highScore", score);
    }
    document.getElementById("highScore").innerText =
        `High Score: ${localStorage.getItem("highScore")}%`;
}

window.restartQuiz = function(){
    location.reload();
};

// Dark Mode
document.getElementById("toggleTheme").onclick = () => {
    document.body.classList.toggle("dark");
};

// Load High Score
document.getElementById("highScore").innerText =
    `High Score: ${localStorage.getItem("highScore") || 0}%`;