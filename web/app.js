
const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");
const counter = document.getElementById("counter");

titleInput.addEventListener("input", function () {
    counter.textContent = titleInput.value.length + " characters";

    if (titleInput.value.trim().length < 3) {
        error.textContent = "Title must contain at least 3 characters";
    } else {
        error.textContent = "";
    }
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const priority = priorityInput.value;

    if (title.length < 3) {
        error.textContent = "Title must contain at least 3 characters";
        return;
    }

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const span = document.createElement("span");
    span.textContent = title + " (" + priority + ")";

    span.addEventListener("click", function () {
        span.classList.toggle("done");
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "btn btn-danger btn-sm";

    deleteButton.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    form.reset();
    counter.textContent = "0 characters";
    error.textContent = "";
});
