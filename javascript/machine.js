let exercises = [];
let currentData = [];

// 데이터 저장
fetch("../exercises.json")
  .then((response) => response.json())
  .then((data) => {
    exercises = data;
    currentData = data;
    render(data);
  });

// 카드 출력 함수
function render(data) {
  const container = document.querySelector(".container");

  let html = "";

  data.forEach((item) => {
    html += `
        <div class ="card">
            <img src="${item.image}" alt="${item.name}" loading = "lazy">
            <div class="text">
                <h2>${item.name}</h2>
                <p>${item.bodyPart}</p>
                <p>${item.equipment}</p>
                <p>${item.target}</p>
                <p>${item.difficulty}</p>
            </div>
        </div>
    `;
  });
  container.innerHTML = html;
}

function Modal(data) {
  const modal = document.querySelector(".modal-content");

  let html = "";

  data.forEach((item) => {
    html += `
      <div class = "detail">
        <img src = "${item.image}" alt="${item.name}">
        <div class = text>
          <p>${item.instructions}</p>
        </div>
      </div>
    `;
  });
  modal.innerHTML = html;
}
const closeBtn = document.querySelector(".close");
const filterBtn = document.querySelector(".filter");
const filterMenu = document.querySelector(".filter-menu");
document.querySelector(".container").addEventListener("click", (e) => {
  const card = e.target.closest;
});

filterBtn.addEventListener("click", () => {
  filterMenu.classList.toggle("active");
});

const filterGroups = document.querySelectorAll(".filter-menu > div");

filterGroups.forEach((group) => {
  group.addEventListener("change", () => {
    let filtered = exercises;

    filterGroups.forEach((group) => {
      const checked = [...group.querySelectorAll("input:checked")].map(
        (input) => input.value,
      );

      if (checked.length > 0) {
        filtered = filtered.filter((item) =>
          checked.some((value) => Object.values(item).includes(value)),
        );
      }
    });

    currentData = filtered;
    render(filtered);
  });
});
const searchInput = document.querySelector(".search input");

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const keyword = searchInput.value.toLowerCase();

    const result = currentData.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.bodyPart.toLowerCase().includes(keyword) ||
        item.target.toLowerCase().includes(keyword) ||
        item.equipment.toLowerCase().includes(keyword) ||
        item.difficulty.toLowerCase().includes(keyword),
    );

    render(result);
  }
});

closeBtn.addEventListener("click", () => {
  filterMenu.classList.remove("active");
});

document.querySelector("#logout").addEventListener("click", () => {
  localStorage.removeItem("token");

  location.href = "./signin.html";
});
