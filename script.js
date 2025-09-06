document.addEventListener("DOMContentLoaded", () => {
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskNameInput = document.getElementById("taskName");
    const prioritySelect = document.getElementById("priority");
    const startDateInput = document.getElementById("startDate");
    const dueDateInput = document.getElementById("dueDate");
    const taskTableBody = document.getElementById("taskTableBody");
    const profileUpload = document.getElementById("profileUpload");
    const profileImageUpload = document.getElementById("profileImageUpload");
    const profileImage = document.getElementById("profileImage");
    const body = document.body;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Function to render tasks
    function renderTasks() {
        taskTableBody.innerHTML = "";
        tasks.forEach((task, index) => {
            const newRow = taskTableBody.insertRow();
            newRow.dataset.index = index;

            newRow.innerHTML = `
                <td><span class="taskNameSpan">${task.taskName}</span></td>
                <td><input type="date" class="startDateInput" value="${task.startDate}" disabled></td>
                <td><input type="date" class="dueDateInput" value="${task.dueDate}" disabled></td>
                <td>
                    <select class="prioritySelect" disabled>
                        <option value="High" ${task.priority === 'High' ? 'selected' : ''}>High</option>
                        <option value="Medium" ${task.priority === 'Medium' ? 'selected' : ''}>Medium</option>
                        <option value="Low" ${task.priority === 'Low' ? 'selected' : ''}>Low</option>
                    </select>
                </td>
                 <td>
                    <select class="statusSelect" disabled>
                        <option value="Pending" ${task.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="In Progress" ${task.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                        <option value="Completed" ${task.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    </select>
                </td>
                <td class="actions">
                    <button class="editBtn">Edit</button>
                    <button class="saveBtn" style="display:none;">Save</button>
                    <button class="deleteBtn">Delete</button>
                </td>
            `;

           const deleteBtn = newRow.querySelector(".deleteBtn");
            deleteBtn.addEventListener("click", (event) => {
                event.stopPropagation();
                deleteRow(index);
            });

           const editBtn = newRow.querySelector(".editBtn");
            editBtn.addEventListener("click", (event) => {
                event.stopPropagation();
                enableEdit(index);
            });
            const statusSelect = newRow.querySelector(".statusSelect");
            statusSelect.addEventListener("change", (event) => {
                event.stopPropagation();
                changeStatus(index, statusSelect.value);
            });
           const saveBtn = newRow.querySelector(".saveBtn");
            saveBtn.addEventListener("click", (event) => {
                event.stopPropagation();
                saveEdit(index);
            });
        });
    }

    // Function to add a task
    function addTask() {
      console.log("addTask called");
        const taskName = taskNameInput.value.trim();
        const priority = prioritySelect.value;
        const startDate = startDateInput.value;
        const dueDate = dueDateInput.value;

        if (!taskName || !startDate || !dueDate) {
            alert("Please fill in all fields.");
            return;
        }

        const task = {
            taskName: taskName,
            priority: priority,
            startDate: startDate,
            dueDate: dueDate,
            status: "Pending"
        };

        tasks.push(task);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();

        taskNameInput.value = "";
        prioritySelect.value = "Medium";
        startDateInput.value = "";
        dueDateInput.value = "";
    }

    // Function to delete a row
    function deleteRow(index) {
       // const index = row.dataset.index;
        tasks.splice(index, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    }
    function changeStatus(index, newStatus) {
       // const index = row.dataset.index;
        tasks[index].status = newStatus;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    }

   function enableEdit(index) {
       // const row = btn.parentNode.parentNode;
        //const index = row.dataset.index;
         const row = taskTableBody.querySelectorAll('tr')[index];
        const span = row.querySelector('.taskNameSpan');
        const startInput = row.querySelector('.startDateInput');
        const dueInput = row.querySelector('.dueDateInput');
        const selects = row.querySelectorAll('td select');
        const prioritySelect = row.querySelector('.prioritySelect');
        const statusSelect = row.querySelector('.statusSelect');
        const editBtn = row.querySelector('.editBtn');
        const saveBtn = row.querySelector('.saveBtn');
        span.contentEditable = true;
        startInput.disabled = false;
        dueInput.disabled = false;
        prioritySelect.disabled = false;
        statusSelect.disabled = false;

        editBtn.style.display = 'none';
        saveBtn.style.display = 'inline-block';
    }

     function saveEdit(index) {
        const row = taskTableBody.querySelectorAll('tr')[index];
        const span = row.querySelector('.taskNameSpan');
        const startInput = row.querySelector('.startDateInput');
        const dueInput = row.querySelector('.dueDateInput');
        const prioritySelect = row.querySelector('.prioritySelect');
        const statusSelect = row.querySelector('.statusSelect');
        const editBtn = row.querySelector('.editBtn');
        const saveBtn = row.querySelector('.saveBtn');
        span.contentEditable = false;
        startInput.disabled = true;
        dueInput.disabled = true;
        prioritySelect.disabled = true;
        statusSelect.disabled = true;

        editBtn.style.display = 'inline-block';
        saveBtn.style.display = 'none';

         // Save changes to local storage
        tasks[index] = {
            taskName: span.textContent,
            priority: prioritySelect.value,
            startDate: startInput.value,
            dueDate: dueInput.value,
            status: statusSelect.value
        };
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    }

    // Profile Image Upload Logic
    profileUpload.addEventListener("click", () => {
        profileImageUpload.click();
    });

    profileImageUpload.addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                profileImage.src = e.target.result;
                localStorage.setItem("profileImage", e.target.result);
            };
            reader.readAsDataURL(file);
        }
    });

    // Initial render
    renderTasks();
   if (addTaskBtn) {
        addTaskBtn.addEventListener("click", addTask);
    } else {
        console.error("addTaskBtn not found!");
    }
});

tsParticles.load("tsparticles", {
  fullScreen: { enable: true },
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    move: { enable: true, speed: 1 },
    opacity: { value: 0.5 },
    links: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.4,
    },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: true, mode: "push" },
    },
  },
  background: {
    color: "#121212" // match your dark mode theme
  }
});
