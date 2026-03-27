// Quiz data: Array of objects with questions, options, and correct answers
const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: 2 // Index of correct answer (0-based)
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        correct: 1
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correct: 1
    }
];

// DOM elements
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const scoreText = document.getElementById('score-text');
const messageText = document.getElementById('message-text');
const restartBtn = document.getElementById('restart-btn');

// Quiz state variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

// Function to load the current question
function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = ''; // Clear previous options
    selectedOption = null;
    nextBtn.disabled = true; // Disable next button until selection

    currentQuestion.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.classList.add('option-btn');
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => selectOption(optionBtn, index));
        optionsContainer.appendChild(optionBtn);
    });
}

// Function to handle option selection
function selectOption(button, index) {
    // Remove selected class from all buttons
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    // Add selected class to clicked button
    button.classList.add('selected');
    selectedOption = index;
    nextBtn.disabled = false; // Enable next button
}

// Function to handle next button click
nextBtn.addEventListener('click', () => {
    if (selectedOption !== null) {
        // Check if answer is correct
        if (selectedOption === quizData[currentQuestionIndex].correct) {
            score++;
        }
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }
});

// Function to show results
function showResults() {
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    scoreText.textContent = `Your score: ${score} out of ${quizData.length}`;
    
    // Determine message based on score
    let message;
    const percentage = (score / quizData.length) * 100;
    if (percentage >= 80) {
        message = "Excellent! You did great!";
    } else if (percentage >= 50) {
        message = "Good job! Keep practicing.";
    } else {
        message = "Try again! You can do better.";
    }
    messageText.textContent = message;
}

// Function to restart the quiz
restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    loadQuestion();
});

// Initialize the quiz
loadQuestion();