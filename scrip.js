function addTodo() {

  let input = document.getElementById("todoInput");
  let task = input.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");

  li.className =
    "list-group-item d-flex justify-content-between align-items-center";

  li.innerHTML = `
    <span onclick="toggleTask(this)">
      ${task}
    </span>

    <button class="btn btn-danger btn-sm"
      onclick="deleteTask(this)">
      Delete
    </button>
  `;

  document.getElementById("todoList").appendChild(li);

  input.value = "";
}

function deleteTask(button) {
  button.parentElement.remove();
}

function toggleTask(task) {
  task.classList.toggle("completed");
}