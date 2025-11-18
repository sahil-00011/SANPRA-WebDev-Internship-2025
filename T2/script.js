// ===================== QUIZ DATA =====================
const questions = [
  {
    question: "Which keyword is used to declare a variable that can be reassigned in JavaScript?",
    options: ["const", "let", "static", "define"],
    correctIndex: 1
  },
  {
    question: "What is the output of: typeof null?",
    options: ["'null'", "'object'", "'undefined'", "'number'"],
    correctIndex: 1
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    options: ["push()", "add()", "append()", "insert()"],
    correctIndex: 0
  },
  {
    question: "How do you write a comment in JavaScript?",
    options: [
      "<!-- comment -->",
      "# comment",
      "// comment",
      "** comment **"
    ],
    correctIndex: 2
  },
  {
    question: "Which of the following is a strict equality operator?",
    options: ["=", "==", "===", "=>"],
    correctIndex: 2
  }
];

// ===================== STATE VARIABLES =====================
let currentQuestionIndex = 0;
let score = 0;
const userAnswers = []; // store selected index for each question

// ===================== DOM ELEMENTS =====================
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const questionCounter = document.getElementById("question-counter");
const scorePreview = document.getElementById("score-preview");
const nextBtn = document.getElementById("next-btn");

const finalScore = document.getElementById("final-score");
const answerReview = document.getElementById("answer-review");
const restartBtn = document.getElementById("restart-btn");

// ===================== INITIALIZATION =====================
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  userAnswers.length = 0; // clear array
  quizScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");
  nextBtn.disabled = true;
  renderQuestion();
  updateMeta();
}

function renderQuestion() {
  const current = questions[currentQuestionIndex];
  questionText.textContent = current.question;

  // Clear previous options
  optionsList.innerHTML = "";

  current.options.forEach((optionText, index) => {
    const li = document.createElement("li");
    li.className = "option-item";

    const label = document.createElement("label");
    label.className = "option-label";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "option";
    input.value = index;
    input.className = "option-input";

    input.addEventListener("change", () => {
      nextBtn.disabled = false;
    });

    const span = document.createElement("span");
    span.textContent = optionText;

    label.appendChild(input);
    label.appendChild(span);
    li.appendChild(label);
    optionsList.appendChild(li);
  });

  // Disable next until an option is selected
  nextBtn.disabled = true;
}

function updateMeta() {
  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  scorePreview.textContent = `Score: ${score}`;
}

// ===================== EVENT HANDLERS =====================
nextBtn.addEventListener("click", () => {
  const selectedOption = document.querySelector("input[name='option']:checked");
  if (!selectedOption) {
    return; // safety, though button disabled if none selected
  }

  const selectedIndex = Number(selectedOption.value);
  userAnswers[currentQuestionIndex] = selectedIndex;

  const correctIndex = questions[currentQuestionIndex].correctIndex;
  if (selectedIndex === correctIndex) {
    score++;
  }

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
    updateMeta();
  } else {
    // Quiz finished
    showResults();
  }
});

restartBtn.addEventListener("click", startQuiz);

// ===================== RESULTS =====================
function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScore.textContent = `You scored ${score} out of ${questions.length}.`;

  // Clear old review
  answerReview.innerHTML = "";

  questions.forEach((q, index) => {
    const li = document.createElement("li");

    const questionP = document.createElement("p");
    questionP.textContent = q.question;

    const correctP = document.createElement("p");
    correctP.innerHTML = `Correct answer: <span class="correct-answer">${q.options[q.correctIndex]}</span>`;

    const userP = document.createElement("p");
    const userIndex = userAnswers[index];
    const userText = userIndex !== undefined ? q.options[userIndex] : "No answer";

    userP.innerHTML = `Your answer: <span class="user-answer">${userText}</span>`;

    if (userIndex === q.correctIndex) {
      userP.querySelector(".user-answer").classList.add("correct");
    } else {
      userP.querySelector(".user-answer").classList.add("wrong");
    }

    li.appendChild(questionP);
    li.appendChild(correctP);
    li.appendChild(userP);
    answerReview.appendChild(li);
  });
}

// ===================== START ON LOAD =====================
startQuiz();
