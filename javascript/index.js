const circle = document.querySelector(".progress");
const text = document.querySelector("#time");
const startBtn = document.querySelector("#startBtn");
const inputEl = document.querySelector("#inputTime");

const circleLength = 502;

let totalTime = 0;
let time = 0;
let timer = null;

let currentMode = "timer";
let isRunning = false;

let exerciseData = [];
let selectedCalories = 0;

function setMode(mode) {
  currentMode = mode;

  if (currentMode === "timer") {
    inputEl.style.display = "inline-block";
  } else if (currentMode === "stopwatch") {
    inputEl.style.display = "none";
  }

  reset();
}

function formatTime(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function toggleStart() {
  if (isRunning) {
    pause();
  } else {
    start();
  }
}

function start() {
  if (selectedCalories === 0) {
    alert("운동 카테고리와 세부 운동을 먼저 선택해 주세요.");
    return;
  }

  clearInterval(timer);
  isRunning = true;
  startBtn.innerText = "일시정지";
  //------------------------------------------
  // 타이머
  //------------------------------------------
  if (currentMode === "timer") {
    if (time === 0) {
      totalTime = Number(document.querySelector("#inputTime").value);
      time = totalTime;
    }
    text.innerHTML = formatTime(time);

    timer = setInterval(() => {
      time--;
      text.innerHTML = formatTime(time);

      const progress = circleLength * (time / totalTime);
      circle.style.strokeDashoffset = circleLength - progress;

      const elapsedTime = totalTime - time;

      if (time <= 0) {
        clearInterval(timer);
        circle.style.strokeDashoffset = circleLength;
        alert("타이머 종료");
        reset();
      }
    }, 1000);
  }
  //------------------------------------------
  // 스톱워치
  //------------------------------------------
  else if (currentMode === "stopwatch") {
    const targetCycle = 60;

    text.innerHTML = formatTime(time);

    timer = setInterval(() => {
      time++;
      text.innerHTML = formatTime(time);

      const currentProgress = (time % targetCycle) / targetCycle;
      circle.style.strokeDashoffset =
        circleLength - circleLength * currentProgress;

      if (timerSecEl) timerSecEl.textContent = time;
    }, 1000);
  }
}

function pause() {
  clearInterval(timer);
  isRunning = false;
  startBtn.innerText = "다시시작";
}

function reset() {
  clearInterval(timer);
  isRunning = false;

  time = 0;
  totalTime = 0;

  text.innerHTML = "00:00";
  circle.style.strokeDashoffset = 0;

  startBtn.innerText = "시작";
}

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");

  const loginBtn = document.querySelector(".login");
  const signupBtn = document.querySelector(".signup");
  const user = document.querySelector(".user");
  const logout = document.querySelector(".logout");
  const username = document.querySelector("#username");

  if (token) {
    // 로그인 상태

    loginBtn.style.display = "none";
    signupBtn.style.display = "none";

    user.style.display = "block";
    logout.style.display = "block";

    // 저장한 아이디 표시
    const member = JSON.parse(localStorage.getItem("member"));

    if (member) {
      username.textContent = member.username;
    }
  } else {
    // 로그아웃 상태

    loginBtn.style.display = "block";
    signupBtn.style.display = "block";

    user.style.display = "none";
    logout.style.display = "none";
  }

  if (logout) {
    logout.addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("member");

      location.href = "./html/signin.html";
    });
  }

  const categorySelect = document.querySelector("#categorySelect");
  const exerciseSelect = document.querySelector("#exercise-select");

  fetch("exercises_with_calories.heuristic-backup-20260721.json")
    .then((response) => response.json())
    .then((data) => {
      exerciseList = data;

      const categories = [...new Set(data.map((item) => item.category))];

      categories.forEach((cat) => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
      });
    })
    .catch((err) => console.error("데이터 로드 실패:", err));

  categorySelect.addEventListener("change", (e) => {
    const selectedCategory = e.target.value;

    exerciseSelect.innerHTML = '<option value="">-- 운동 선택 --</option>';
    selectedCalories = 0;

    if (!selectedCategory) return;

    const filteredExercises = exerciseList.filter(
      (item) => item.category === selectedCategory,
    );

    filteredExercises.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.caloriesPerHour;
      option.textContent = `${item.name}`;
      exerciseSelect.appendChild(option);
    });
  });
  exerciseSelect.addEventListener("change", (e) => {
    const calories = Number(e.target.value);
    if (calories) {
      selectedCalories = calories;
    } else {
      selectedCalories = 0;
    }
  });
});
