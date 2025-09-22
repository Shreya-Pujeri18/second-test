const USERNAME = "Shreya";
const PASSWORD = "5337";


const questions = [
    {
        question: "Which animal is known as the king of jungle?",
        answers: ["Elephant", "Lion", "Fox", "Tiger"],
        correct: 2
    },
    {
        question: "How amy days are there in week?",
        answers: ["Five", "six", "Seven", "Eight"],
        correct: 3
    },
    {
        question: "What is the chemical symbol for gold?",
        answers: ["Au", "Ag", "Ca", "Mg"],
        correct: 1
    },
    {
        question: "How many Continents are there in the world?",
        answers: ["Ten", "Nine", "Eight", "Seven"],
        correct: 4
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Earth", "Mars", "Saturn", "Mercury"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("login-error");

    if (username === USERNAME && password === PASSWORD) {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("quiz-container").classList.remove("hidden");
        loadQuestion();
    } else {
        error.textContent = "Invalid credentials!";
    }
}

function loadQuestion() {
    const q = questions[currentQuestion];
    const quizDiv = document.getElementById("quiz");
    quizDiv.innerHTML = `
        <div class="question"><strong>Q${currentQuestion + 1}:</strong> ${q.question}</div>
        <div class="answers">
          ${q.answers
            .map(
                (answer, index) =>
                    `<label><input type="radio" name="answer" value="${index}" /> ${answer}</label>`
            )
            .join("")}
        </div>
      `;
}

function submitAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
        alert("Please select an answer.");
        return;
    }

    const answer = parseInt(selected.value);
    if (answer === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz").innerHTML = "";
        document.querySelector("button").style.display = "none";
        document.getElementById("result").textContent = `You scored ${score} out of ${questions.length}!`;
    }
}


