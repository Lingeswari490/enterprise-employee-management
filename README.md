# Enterprise Employee Management System

## Project Overview
An Enterprise Employee Management System built using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript.

The application allows users to manage employee records through a web interface.

## Technologies Used
- Java 17
- Spring Boot
- Spring Data JPA
- MySQL
- HTML5
- CSS3
- JavaScript
- Maven
- Swagger / OpenAPI

## Features
- Add new employees
- View all employees
- Search employee by ID through REST API
- Update employee details
- Delete employee records
- MySQL database integration
- Global exception handling
- Swagger API documentation
- Responsive frontend

## Project Structure
```text
enterprise-employee-management/
├── backend/
│   └── demo/
│       └── src/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## Backend Setup
1. Open the backend/demo folder.
2. Configure MySQL database credentials in application.properties.
3. Create the database named enterprise_employee_db.
4. Run the application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:
http://localhost:8080

## Frontend Setup
1. Open the frontend folder in VS Code.
2. Open index.html using Live Server.
3. Use the employee form to manage employee records.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/employees | Add employee |
| GET | /api/employees | Get all employees |
| GET | /api/employees/{id} | Get employee by ID |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

## Swagger Documentation
http://localhost:8080/swagger-ui/index.html

## Database
Database name: enterprise_employee_db

Table name: employees

## Author
Enterprise Java Full Stack Capstone Project
