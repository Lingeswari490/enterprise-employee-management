# Enterprise Employee Management System

## 1. Project Overview

The Enterprise Employee Management System is a Java Full Stack web application developed using Spring Boot, Spring Security, JWT Authentication, MySQL, HTML5, CSS3, and JavaScript.

The application allows authenticated users to securely manage employee records through a responsive web interface.

Users can register, log in, and perform employee management operations using secure REST APIs.

## 2. Technologies Used

- Java 17
- Spring Boot 4.2.1
- Spring Security
- JWT Authentication
- BCrypt Password Encryption
- Spring Data JPA
- Hibernate ORM
- MySQL 8
- HTML5
- CSS3
- JavaScript
- Maven
- Swagger / OpenAPI
- Postman
- Git and GitHub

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
- JWT authorization through Swagger UI
- Frontend and backend integration
- Stateless authentication

## 4. Project Architecture

The application follows a three-layer architecture.

1. **Frontend:** HTML, CSS, and JavaScript provide the user interface.
2. **Backend:** Spring Boot REST APIs handle business logic, authentication, and employee operations.
3. **Database:** MySQL stores user and employee information.

### Application Flow

Frontend → Spring Boot REST API → Spring Security / JWT → Spring Data JPA → MySQL Database

## 5. Project Structure

```text
enterprise-employee-management/
│
├── backend/
│   └── demo/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       │   └── com/example/demo/
│       │       │       ├── DemoApplication.java
│       │       │       ├── Employee.java
│       │       │       ├── EmployeeController.java
│       │       │       ├── EmployeeRepository.java
│       │       │       ├── AuthController.java
│       │       │       ├── User.java
│       │       │       ├── UserRepository.java
│       │       │       ├── CustomUserDetailsService.java
│       │       │       ├── SecurityConfig.java
│       │       │       ├── JwtService.java
│       │       │       ├── JwtAuthenticationFilter.java
│       │       │       └── OpenApiConfig.java
│       │       │
│       │       └── resources/
│       │           └── application.properties
│       │
│       ├── pom.xml
│       └── mvnw.cmd
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

## 6. Backend Setup

### Prerequisites

Install the following software:

- Java JDK 17
- MySQL Server
- MySQL Workbench
- Visual Studio Code

### Step 1: Create the database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE enterprise_employee_db;
```

### Step 2: Open the backend folder

Open PowerShell and navigate to:

```powershell
cd C:\Users\Dell\Desktop\enterprise-employee-management\backend\demo
```

### Step 3: Configure environment variables

Set the MySQL password:

```powershell
$env:DB_PASSWORD = Read-Host "Enter your MySQL root password"
```

Generate a secure JWT secret:

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$env:JWT_SECRET_BASE64 = [Convert]::ToBase64String($bytes)
$rng.Dispose()
```

Keep both environment variables available in the same PowerShell session while running the backend.

Do not publish database passwords or JWT secrets on GitHub.

### Step 4: Run the Spring Boot application

Execute:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend runs at:

http://localhost:8080

## 7. Frontend Setup

1. Open the `frontend` folder in Visual Studio Code.
2. Open `index.html`.
3. Run the application using the VS Code Live Server extension.
4. Open the frontend in your browser.
5. Register a new user.
6. Log in using registered credentials.
7. Manage employee records through the dashboard.

The frontend communicates with the Spring Boot backend through REST APIs.

## 8. API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and generate JWT |

### Employee APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/employees` | Add employee |
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

**Note:** Employee APIs require JWT authentication.

## 9. Security Implementation

The application uses Spring Security and JWT authentication to protect employee management endpoints.

Security features include:

- BCrypt password hashing.
- JWT token generation and validation.
- Custom UserDetailsService.
- JWT authentication filter.
- Stateless session management.
- Public registration and login endpoints.
- Protected employee REST APIs.
- JSON authentication error responses.
- Swagger bearer token authorization.

## 10. Swagger API Documentation

Swagger UI provides interactive documentation for testing REST APIs.

**Swagger UI:**

http://localhost:8080/swagger-ui/index.html

**OpenAPI JSON:**

http://localhost:8080/v3/api-docs

Users can authorize Swagger using a JWT token and test protected employee endpoints.

## 11. Database Configuration

**Database name:** `enterprise_employee_db`

**Database tables:**

- `employees`
- `users`

MySQL stores employee records and registered user information.

Spring Data JPA and Hibernate handle database operations.

## 12. Testing

The following functionality has been tested:

- User registration.
- User login.
- JWT token generation.
- Password encryption using BCrypt.
- Add employee.
- View all employees.
- Search employee by ID.
- Update employee.
- Delete employee.
- Protected employee APIs.
- Swagger API documentation.
- Swagger JWT authorization.
- Frontend and backend integration.

## 13. Future Enhancements

- Employee search and filtering.
- Role-based access control.
- Pagination and sorting.
- Deployment to a cloud platform.
- Improved dashboard and reporting.

## 14. Author

**Project:** Enterprise Employee Management System

**Category:** Enterprise Java Full Stack Capstone Project

**Technologies:** Java, Spring Boot, Spring Security, JWT, MySQL, HTML, CSS, JavaScript.

