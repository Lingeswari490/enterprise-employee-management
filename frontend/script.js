
const API_URL = "http://localhost:8080/api/employees";
const AUTH_URL = "http://localhost:8080/api/auth";

// HTML elements
const authSection = document.getElementById("authSection");
const employeeSection = document.getElementById("employeeSection");

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const authMessage = document.getElementById("authMessage");

const logoutButton = document.getElementById("logoutButton");

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

let editingId = null;

// Get saved JWT token
function getToken() {
    return localStorage.getItem("jwtToken");
}

// Show authenticated employee section
function showEmployeeSection() {
    authSection.style.display = "none";
    employeeSection.style.display = "block";
    loadEmployees();
}

// Show login and registration section
function showAuthSection() {
    authSection.style.display = "block";
    employeeSection.style.display = "none";
    employeeTable.innerHTML = "";
}

// Common headers for protected requests
function getAuthHeaders() {
    return {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + getToken()
    };
}

// User registration
registerForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const user = {
        name: document.getElementById("registerName").value,
        email: document.getElementById("registerEmail").value,
        password: document.getElementById("registerPassword").value
    };

    try {
        const response = await fetch(`${AUTH_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed");
        }

        authMessage.textContent = "Registration successful! Please log in.";
        authMessage.style.color = "green";

        registerForm.reset();

    } catch (error) {
        authMessage.textContent = error.message;
        authMessage.style.color = "red";
    }
});

// User login
loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const credentials = {
        email: document.getElementById("loginEmail").value.trim(),
        password: document.getElementById("loginPassword").value
    };

    try {
        const response = await fetch(`${AUTH_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(credentials)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Login failed");
        }

        // Save JWT token
        localStorage.setItem("jwtToken", result.token);

        loginForm.reset();
        authMessage.textContent = "";

        alert("Login successful!");

        showEmployeeSection();

    } catch (error) {
        authMessage.textContent = error.message;
        authMessage.style.color = "red";
    }
});

// Load employees
async function loadEmployees() {
    try {
        const response = await fetch(API_URL, {
            method: "GET",
            headers: getAuthHeaders()
        });

        if (response.status === 401) {
            logout();
            alert("Session expired. Please log in again.");
            return;
        }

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
            editButton.addEventListener("click", () => {
                editEmployee(employee);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.addEventListener("click", () => {
                deleteEmployee(employee.id);
            });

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
                headers: getAuthHeaders(),
                body: JSON.stringify(employee)
            }
        );

        if (response.status === 401) {
            logout();
            alert("Please log in again.");
            return;
        }

        if (!response.ok) {
            throw new Error("Employee save failed");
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

// Edit employee
function editEmployee(employee) {
    editingId = employee.id;

    document.getElementById("id").value = employee.id;
    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value =
        employee.department ?? "";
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
            method: "DELETE",
            headers: getAuthHeaders()
        });

        if (response.status === 401) {
            logout();
            alert("Please log in again.");
            return;
        }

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

// Reset employee form
function resetForm() {
    employeeForm.reset();
    editingId = null;

    document.getElementById("id").readOnly = false;

    submitButton.textContent = "Add Employee";
    cancelButton.style.display = "none";
}

// Cancel editing
cancelButton.addEventListener("click", resetForm);

// Logout
function logout() {
    localStorage.removeItem("jwtToken");
    resetForm();
    showAuthSection();
}

// Logout button
logoutButton.addEventListener("click", function() {
    logout();
    alert("Logged out successfully!");
});

// Check login when page opens
if (getToken()) {
    showEmployeeSection();
} else {
    showAuthSection();
}
