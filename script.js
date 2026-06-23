/* =====================================
   NDA ASPIRANTS HUB
   Premium JavaScript
===================================== */

/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";

      setTimeout(() => {
        loader.style.display = "none";
      }, 500);
    }, 1200);
  }
});

/* =========================
   MOBILE MENU
========================= */

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle = document.getElementById("themeToggle");

function loadTheme() {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }
}

loadTheme();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    localStorage.setItem(
      "theme",
      document.body.classList.contains("light-mode")
        ? "light"
        : "dark"
    );
  });
}

/* =========================
   BACK TO TOP BUTTON
========================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (!backToTop) return;

  backToTop.style.display =
    window.scrollY > 400 ? "block" : "none";
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* =========================
   NDA QUIZ QUESTIONS
========================= */

const questions = [
  {
    question: "NDA examination is conducted by?",
    options: ["SSC", "UPSC", "CBSE", "NTA"],
    answer: "UPSC"
  },
  {
    question: "Full form of NDA?",
    options: [
      "National Defence Academy",
      "National Development Agency",
      "National Defence Authority",
      "National Duty Academy"
    ],
    answer: "National Defence Academy"
  },
  {
    question: "NDA is located in?",
    options: ["Pune", "Delhi", "Mumbai", "Chennai"],
    answer: "Pune"
  },
  {
    question: "SSB stands for?",
    options: [
      "Service Selection Board",
      "Special Service Bureau",
      "Service Standard Board",
      "Selection Service Branch"
    ],
    answer: "Service Selection Board"
  },
  {
    question: "NDA written exam contains?",
    options: [
      "1 Paper",
      "2 Papers",
      "3 Papers",
      "4 Papers"
    ],
    answer: "2 Papers"
  },
  {
    question: "Which subject is part of GAT?",
    options: [
      "History",
      "Physics",
      "Chemistry",
      "All of These"
    ],
    answer: "All of These"
  },
  {
    question: "Army, Navy and _____ train together.",
    options: [
      "Police",
      "Air Force",
      "BSF",
      "CRPF"
    ],
    answer: "Air Force"
  },
  {
    question: "NDA entry is after?",
    options: [
      "10th",
      "12th",
      "Graduation",
      "Diploma"
    ],
    answer: "12th"
  },
  {
    question: "Which quality is most important?",
    options: [
      "Leadership",
      "Discipline",
      "Integrity",
      "All of These"
    ],
    answer: "All of These"
  },
  {
    question: "Who conducts the SSB Interview?",
    options: [
      "UPSC",
      "Army Board",
      "Service Selection Board",
      "NDA"
    ],
    answer: "Service Selection Board"
  }
];

/* =========================
   RENDER QUIZ
========================= */

const quizForm = document.getElementById("quizForm");
const progressBar = document.getElementById("progress");

if (quizForm) {
  questions.forEach((q, index) => {
    const questionDiv = document.createElement("div");

    questionDiv.classList.add("question-box");

    questionDiv.innerHTML = `
      <h4>${index + 1}. ${q.question}</h4>

      ${q.options
        .map(
          option => `
          <label>
            <input
              type="radio"
              name="q${index}"
              value="${option}">
            ${option}
          </label>
        `
        )
        .join("")}
    `;

    quizForm.appendChild(questionDiv);
  });
}

/* =========================
   QUIZ PROGRESS
========================= */

document.addEventListener("change", () => {
  const answered = document.querySelectorAll(
    'input[type="radio"]:checked'
  ).length;

  const percentage =
    (answered / questions.length) * 100;

  if (progressBar) {
    progressBar.style.width = percentage + "%";
  }
});

/* =========================
   QUIZ SUBMISSION
========================= */

const submitQuizBtn =
  document.getElementById("submitQuiz");

const resultContainer =
  document.getElementById("quizResult");

if (submitQuizBtn) {
  submitQuizBtn.addEventListener("click", () => {
    let score = 0;

    questions.forEach((question, index) => {
      const selected = document.querySelector(
        `input[name="q${index}"]:checked`
      );

      if (
        selected &&
        selected.value === question.answer
      ) {
        score++;
      }
    });

    const percentage = Math.round(
      (score / questions.length) * 100
    );

    let message = "";

    if (percentage >= 80) {
      message = "🏆 Excellent";
    } else if (percentage >= 50) {
      message = "✅ Good";
    } else {
      message = "📚 Needs Improvement";
    }

    resultContainer.innerHTML = `
      <div class="result-card">
        <h2>Your Result</h2>
        <h3>${score}/${questions.length}</h3>
        <p>${percentage}%</p>
        <p>${message}</p>

        <button
          onclick="location.reload()"
          class="btn gold-btn">
          Retake Test
        </button>
      </div>
    `;
  });
}

/* =========================
   QUIZ TIMER
========================= */

const timerDisplay =
  document.getElementById("timer");

let timeLeft = 15 * 60;

function updateTimer() {
  if (!timerDisplay) return;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  timerDisplay.textContent =
    `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;

  if (timeLeft <= 0) {
    clearInterval(timerInterval);

    alert("Time is up!");
    return;
  }

  timeLeft--;
}

const timerInterval =
  setInterval(updateTimer, 1000);

updateTimer();

/* =========================
   STUDY PLANNER
========================= */

const taskInput =
  document.getElementById("taskInput");

const addTaskBtn =
  document.getElementById("addTask");

const taskList =
  document.getElementById("taskList");

const plannerPercent =
  document.getElementById("plannerPercent");

let tasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

function updatePlannerProgress() {
  if (!plannerPercent) return;

  const completed =
    tasks.filter(t => t.completed).length;

  const percentage =
    tasks.length === 0
      ? 0
      : Math.round(
          (completed / tasks.length) * 100
        );

  plannerPercent.textContent =
    `${percentage}% Completed`;
}

function renderTasks() {
  if (!taskList) return;

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${
        task.completed ? "completed" : ""
      }">
        ${task.text}
      </span>

      <div>
        <button onclick="toggleTask(${index})">
          ✔
        </button>

        <button onclick="deleteTask(${index})">
          ❌
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updatePlannerProgress();
  saveTasks();
}

window.toggleTask = function(index) {
  tasks[index].completed =
    !tasks[index].completed;

  renderTasks();
};

window.deleteTask = function(index) {
  tasks.splice(index, 1);
  renderTasks();
};

if (addTaskBtn) {
  addTaskBtn.addEventListener("click", () => {
    const value = taskInput.value.trim();

    if (!value) return;

    tasks.push({
      text: value,
      completed: false
    });

    taskInput.value = "";

    renderTasks();
  });
}

renderTasks();

/* =========================
   MOTIVATIONAL QUOTES
========================= */

const quotes = [
  "Discipline is the soul of an army.",
  "Victory belongs to the prepared.",
  "Leadership starts with self-discipline.",
  "Success in NDA begins today.",
  "Small daily improvements create great officers.",
  "Courage and commitment define a warrior."
];

let quoteIndex = 0;

const quoteBox =
  document.getElementById("quoteBox");

function showQuote() {
  if (!quoteBox) return;

  quoteBox.textContent =
    quotes[quoteIndex];
}

document
  .getElementById("nextQuote")
  ?.addEventListener("click", () => {
    quoteIndex =
      (quoteIndex + 1) % quotes.length;

    showQuote();
  });

document
  .getElementById("prevQuote")
  ?.addEventListener("click", () => {
    quoteIndex =
      (quoteIndex - 1 + quotes.length) %
      quotes.length;

    showQuote();
  });

setInterval(() => {
  quoteIndex =
    (quoteIndex + 1) % quotes.length;

  showQuote();
}, 5000);

showQuote();

/* =========================
   CONTACT FORM
========================= */

const contactForm =
  document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener(
    "submit",
    e => {
      e.preventDefault();

      alert(
        "Message sent successfully!"
      );

      contactForm.reset();
    }
  );
}