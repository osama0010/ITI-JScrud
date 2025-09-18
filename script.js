const titleInput = document.getElementById("taskTitle");
const descInput = document.getElementById("taskDesc");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");


function addTask() {
  const titleText = titleInput.value.trim();
  const descText = descInput.value.trim();

  if (titleText === "") return;

  const li = document.createElement("li");

  // Title
  const titleEl = document.createElement("div");
  titleEl.textContent = titleText;
  titleEl.className = "task-title";

  li.appendChild(titleEl);

  // Description
  if (descText !== "") {
    const descEl = document.createElement("div");
    descEl.textContent = descText;
    descEl.className = "task-desc";
    li.appendChild(descEl);
  }

  // Toggle green on click
  li.addEventListener("click", function () {
    li.classList.toggle("done");
  });

  taskList.appendChild(li);

  // Clear inputs
  titleInput.value = "";
  descInput.value = "";
}

addBtn.addEventListener("click", addTask);


titleInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

descInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

searchInput.addEventListener("input", function () {
  const filter = searchInput.value.toLowerCase();
  const tasks = taskList.getElementsByTagName("li");

  for (let i = 0; i < tasks.length; i++) {
    let text = tasks[i].textContent.toLowerCase();
    if (text.includes(filter)) {
      tasks[i].style.display = "";
    } else {
      tasks[i].style.display = "none";
    }
  }
});
