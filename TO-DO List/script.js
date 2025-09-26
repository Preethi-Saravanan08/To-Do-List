const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const taskName = document.getElementById("task-name").value;
  const startDate = document.getElementById("start-date").value;
  const dueDate = document.getElementById("due-date").value;
  const priority = document.getElementById("priority").value;

  addTask(taskName, startDate, dueDate, priority);

  form.reset();
});

function addTask(name, start, due, priority) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td data-label="Task Name">${name}</td>
    <td data-label="Start Date">${start}</td>
    <td data-label="Due Date">${due}</td>
    <td data-label="Priority">${priority}</td>
    <td data-label="Status">Pending</td>
    <td data-label="Actions">
      <button class="action-btn edit">Edit</button>
      <button class="action-btn delete">Delete</button>
    </td>
  `;

  // Edit button → Update status
  row.querySelector(".edit").addEventListener("click", () => {
    const newStatus = prompt("Update Status (Pending / Completed):");
    if (newStatus) row.cells[4].innerText = newStatus;
  });

  // Delete button
  row.querySelector(".delete").addEventListener("click", () => {
    row.remove();
  });

  taskList.appendChild(row);
}
