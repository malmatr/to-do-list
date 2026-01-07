let todoArray = [];
const text = document.getElementById("text");
const addTaskButton = document.getElementById("add-task-btn");
const saveTaskButton = document.getElementById("save-todo-btn");
const listBox = document.getElementById("listBox");
const saveIndex = document.getElementById("saveIndex");

/* -----------------------------
   ADD TODO (Click + Enter)
------------------------------ */
addTaskButton.addEventListener("click", addTodo);
text.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

function addTodo(e) {
  if (e) e.preventDefault();

  let todo = localStorage.getItem("todo");
  todoArray = todo ? JSON.parse(todo) : [];

  if (text.value.trim() === "") {
    alert("Input is empty");
    return;
  }

  todoArray.push(text.value.trim());
  text.value = "";

  localStorage.setItem("todo", JSON.stringify(todoArray));
  displayTodo();
}

/* -----------------------------
   DISPLAY TODO
------------------------------ */
function displayTodo() {
  let todo = localStorage.getItem("todo");
  todoArray = todo ? JSON.parse(todo) : [];

  let htmlCode = "";
  todoArray.forEach((item, ind) => {
    htmlCode += `
      <div class="flex mb-4 items-center">
        <p class="w-full text-grey-darkest font-bold">${item}</p>
        <button onclick="edit(${ind})"
          class="flex-no-shrink p-2 ml-4 mr-2 rounded text-white text-grey bg-green-500">
          Edit
        </button>
        <button onclick="deleteTodo(${ind})"
          class="flex-no-shrink p-2 ml-2 rounded text-white bg-red-500">
          Delete
        </button>
      </div>
    `;
  });

  listBox.innerHTML = htmlCode;
}

/* -----------------------------
   DELETE TODO
------------------------------ */
function deleteTodo(ind) {
  let todo = localStorage.getItem("todo");
  todoArray = JSON.parse(todo);

  todoArray.splice(ind, 1);
  localStorage.setItem("todo", JSON.stringify(todoArray));
  displayTodo();
}

/* -----------------------------
   EDIT TODO
------------------------------ */
function edit(ind) {
  let todo = localStorage.getItem("todo");
  todoArray = JSON.parse(todo);

  text.value = todoArray[ind];
  saveIndex.value = ind;

  addTaskButton.style.display = "none";
  saveTaskButton.style.display = "block";
}

/* -----------------------------
   SAVE EDITED TODO
------------------------------ */
saveTaskButton.addEventListener("click", () => {
  let todo = localStorage.getItem("todo");
  todoArray = JSON.parse(todo);

  let id = saveIndex.value;
  todoArray[id] = text.value.trim();

  text.value = "";
  addTaskButton.style.display = "block";
  saveTaskButton.style.display = "none";

  localStorage.setItem("todo", JSON.stringify(todoArray));
  displayTodo();
});

/* -----------------------------
   LOAD TODOS ON PAGE LOAD
------------------------------ */
window.onload = displayTodo;
