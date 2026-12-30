# Enterprise Employee Management System

## 1. Project Overview

The Enterprise Employee Management System is a Java Full Stack web application developed using Spring Boot, Spring Security, JWT Authentication, MySQL, HTML, CSS, and JavaScript.

The application allows authenticated users to securely manage employee records through a web interface.

## 2. Technologies Used

- Java 17
- Spring Boot
- Spring Security 6
- JWT Authentication
- BCrypt Password Encryption
- Spring Data JPA
- MySQL
- HTML5
- CSS3
- JavaScript
- Maven
- Swagger / OpenAPI

## 3. Features

- User registration and login
- JWT-based authentication
- BCrypt password encryption
- Secure employee management
- Add new employees
- View all employees
- Search employee by ID
- Update employee details
- Delete employee records
- MySQL database integration
- Global exception handling
- Swagger API documentation
- Frontend and backend integration

## 4. Project Architecture

The application follows a three-layer architecture:

1. **Frontend:** HTML, CSS, and JavaScript provide the user interface.
2. **Backend:** Spring Boot REST APIs handle business logic, authentication, and employee operations.
3. **Database:** MySQL stores user and employee information.

## 5. Project Structure

```text
enterprise-employee-management/
├── backend/
│   └── demo/
│       ├── src/main/java/com/example/demo/
│       ├── src/main/resources/
│       │   └── application.properties
│       └── pom.xml
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## 6. Backend Setup

1. Install Java 17 and MySQL.
2. Open the `backend/demo` folder.
3. Create the MySQL database:

```sql
CREATE DATABASE enterprise_employee_db;
```

4. Configure database credentials using the `DB_PASSWORD` environment variable.
5. Open PowerShell in the backend/demo directory.
6. Run the application:

```powershell
$env:DB_PASSWORD = "YOUR_MYSQL_PASSWORD"
.\mvnw.cmd spring-boot:run
```

Backend URL:

http://localhost:8080

## 7. Frontend Setup

1. Open the frontend folder in VS Code.
2. Open `index.html` using Live Server.
3. Register a new user.
4. Log in using registered credentials.
5. Manage employee records through the dashboard.

## 8. API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and generate JWT |

### Employee APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/employees | Add employee |
| GET | /api/employees | Get all employees |
| GET | /api/employees/{id} | Get employee by ID |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

Employee APIs require JWT authentication.

## 9. Security

- Spring Security protects employee APIs.
- JWT tokens authenticate users.
- BCrypt encrypts user passwords before database storage.
- Stateless session management is configured.
- Unauthorized requests receive authentication error responses.

## 10. Swagger API Documentation

Swagger UI:

http://localhost:8080/swagger-ui/index.html

OpenAPI documentation:

http://localhost:8080/v3/api-docs

## 11. Database

Database name: `enterprise_employee_db`

Tables:
- employees
- users

## 12. Testing

The following functionality has been tested:

- User registration
- User login
- JWT token generation
- Add employee
- View employees
- Update employee
- Delete employee
- Swagger API documentation

## 13. Author

Enterprise Java Full Stack Capstone Project