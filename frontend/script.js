
const API_URL = "http://localhost:8080/api/employees";

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

let editingId = null;

// Load and display employees
async function loadEmployees() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }

        const employees = await response.json();
        employeeTable.innerHTML = "";

        employees.forEach(employee => {
            const row = document.createElement("tr");

            [
                employee.id,
                employee.name,
                employee.email,
                employee.department,
                employee.salary
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionsCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.type = "button";
            editButton.addEventListener("click", () => editEmployee(employee));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.addEventListener("click", () => deleteEmployee(employee.id));

            actionsCell.appendChild(editButton);
            actionsCell.appendChild(deleteButton);
            row.appendChild(actionsCell);

            employeeTable.appendChild(row);
        });

    } catch (error) {
        console.error(error);
        alert("Unable to load employees. Check the backend.");
    }
}

// Add or update employee
employeeForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const employee = {
        id: editingId !== null
            ? editingId
            : Number(document.getElementById("id").value),
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        salary: Number(document.getElementById("salary").value)
    };

    const isEditing = editingId !== null;

    try {
        const response = await fetch(
            isEditing ? `${API_URL}/${editingId}` : API_URL,
            {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            }
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        alert(isEditing
            ? "Employee updated successfully!"
            : "Employee added successfully!");

        resetForm();
        await loadEmployees();

    } catch (error) {
        console.error(error);
        alert("Unable to save employee. Check the backend.");
    }
});

// Fill form for editing
function editEmployee(employee) {
    editingId = employee.id;

    document.getElementById("id").value = employee.id;
    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department ?? "";
    document.getElementById("salary").value = employee.salary;

    document.getElementById("id").readOnly = true;

    submitButton.textContent = "Update Employee";
    cancelButton.style.display = "inline-block";
}

// Delete employee
async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Employee deleted successfully!");
        await loadEmployees();

    } catch (error) {
        console.error(error);
        alert("Unable to delete employee.");
    }
}

// Cancel editing and reset form
function resetForm() {
    employeeForm.reset();
    editingId = null;

    document.getElementById("id").readOnly = false;

    submitButton.textContent = "Add Employee";
    cancelButton.style.display = "none";
}

cancelButton.addEventListener("click", resetForm);

// Load employees when page opens
loadEmployees();
