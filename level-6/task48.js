
let questions = [

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correctAnswer: 0
    },

    {
        question: "Which language is used for website styling?",
        options: [
            "JavaScript",
            "Python",
            "CSS",
            "PHP"
        ],
        correctAnswer: 2
    },

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
            "int",
            "let",
            "string",
            "define"
        ],
        correctAnswer: 1
    },

    {
        question: "Which symbol is used for strict equality?",
        options: [
            "=",
            "==",
            "===",
            "!="
        ],
        correctAnswer: 2
    },

    {
        question: "Which method adds an element to the end of an array?",
        options: [
            "pop()",
            "shift()",
            "push()",
            "slice()"
        ],
        correctAnswer: 2
    }

];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

let questionDiv = document.getElementById("question");
let optionsDiv = document.getElementById("options");
let nextBtn = document.getElementById("nextBtn");

let quizDiv = document.getElementById("quiz");
let resultDiv = document.getElementById("result");


// Display Question
function displayQuestion() {

    selectedAnswer = null;

    nextBtn.disabled = true;

    let current = questions[currentQuestion];

    questionDiv.textContent =
        `Question ${currentQuestion + 1}: ${current.question}`;

    optionsDiv.innerHTML = "";

    for (let i = 0; i < current.options.length; i++) {

        optionsDiv.innerHTML += `
            <div>
                <input 
                    type="radio"
                    name="answer"
                    id="option${i}"
                    value="${i}"
                    onchange="selectAnswer(${i})"
                >

                <label for="option${i}">
                    ${current.options[i]}
                </label>
            </div>
        `;

    }

}


// Select Answer
function selectAnswer(answer) {

    selectedAnswer = answer;

    nextBtn.disabled = false;

}


// Next Question
function nextQuestion() {

    if (selectedAnswer === null) {
        return;
    }

    if (selectedAnswer === questions[currentQuestion].correctAnswer) {

        score++;

    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    }
    else {

        showResult();

    }

}


// Show Final Result
function showResult() {

    quizDiv.style.display = "none";

    resultDiv.style.display = "block";

    let percentage = (score / questions.length) * 100;

    document.getElementById("score").textContent =
        `Your Score: ${score} / ${questions.length}`;

    document.getElementById("percentage").textContent =
        `Your Percentage: ${percentage}%`;

}


// Restart Quiz
function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    selectedAnswer = null;

    quizDiv.style.display = "block";

    resultDiv.style.display = "none";

    displayQuestion();

}


// Start Quiz
displayQuestion();