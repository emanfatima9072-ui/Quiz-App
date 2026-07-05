let questions =[
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false }
        ]
    },
    {
        question: "What is 2 + 2?",
        answers: [
            { text: "3", correct: false },
            { text: "4", correct: true },
            { text: "5", correct: false },
            { text: "6", correct: false }
        ]
    },
    {
        question: "What is the largest planet in our solar system?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Jupiter", correct: true },
            { text: "Saturn", correct: false },
            { text: "Mars", correct: false }
        ]
    },
    {
        question: "What is the capital of Germany?",
        answers: [
            { text: "Rome", correct: false },
            { text: "Stockholm", correct: false },
            { text: "Berlin", correct: true },
            { text: "Oslo", correct: false }
        ]
    },
    {
        question: "What is the capital of Japan?",
        answers: [
            { text: "Seoul", correct: false },
            { text: "Beijing", correct: false },
            { text: "Tokyo", correct: true },
            { text: "Bangkok", correct: false }
        ]
    }
]
let questionElement = document.querySelector("#question");
let answerButtons = document.querySelector("#answer-buttons");
let nextButton = document.querySelector("#next-btn");
let currentQuestionIndex = 0;
let score = 0;
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    displayQuestions();
}

function displayQuestions() {
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    answerButtons.innerHTML = "";
    currentQuestion.answers.forEach(function(answer) {
        let button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("option");
        button.addEventListener("click",function(){
           if(answer.correct){
            button.style.background = "green";
            score++;
           }
           else{
            button.style.background = "red";
           }
           Array.from(answerButtons.children).forEach(function (button){

            button.disabled = true;
           });
           nextButton.style.display="block";
        });
        answerButtons.appendChild(button);

    });
}
startQuiz();
nextButton.addEventListener("click", function () {
    if (nextButton.textContent === "Restart") {
        nextButton.textContent = "Next";
        startQuiz();
        return;
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        displayQuestions();
    }
    else{
        showScore();
    }
   
});
function showScore() {
    questionElement.textContent = `Your score is ${score} out of ${questions.length}`;
    answerButtons.innerHTML = "";
    nextButton.textContent = "Restart";
    nextButton.style.display = "block";
}