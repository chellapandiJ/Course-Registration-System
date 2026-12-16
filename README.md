# Course Registration System

A Full Stack Web Application that allows students to explore available courses and register online. Administrators can securely manage courses and student registrations through an admin dashboard.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- Maven

### Database
- MySQL

### Tools
- IntelliJ IDEA
- Postman
- Git
- GitHub

## Features

### Student Module
- View available courses.
- Explore course details.
- Register for courses.
- Submit registration details.

### Admin Module
- Secure admin login using JWT authentication.
- View dashboard.
- Add, update, and delete courses.
- View student registrations.
- Update and delete registrations.
- Protected admin APIs.

## Project Structure

```text
Course-Registration-System/
│
├── course-backend/
│   ├── src/
│   └── pom.xml
│
├── course-frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/chellapandiJ/Course-Registration-System.git
cd Course-Registration-System
```

### 2. Backend Setup

- Open `course-backend` in IntelliJ IDEA.
- Configure your MySQL database.
- Set the required environment variables:

```text
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_base64_jwt_secret
```

- Run the Spring Boot application.

Backend URL:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open a terminal inside `course-frontend` and run:

```bash
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/Courses` | View courses |
| POST | `/Courses` | Add course (Admin) |
| PUT | `/Courses/{id}` | Update course (Admin) |
| DELETE | `/Courses/{id}` | Delete course (Admin) |
| POST | `/Register` | Student registration |
| GET | `/Register` | View registrations (Admin) |
| PUT | `/Register/{id}` | Update registration (Admin) |
| DELETE | `/Register/{id}` | Delete registration (Admin) |
| POST | `/auth/login` | Admin authentication |

## Security

- JWT-based authentication.
- Spring Security authorization.
- Protected administrator operations.
- Environment variables for sensitive configuration.

## Developer

**Chellapandi J**

MCA Graduate | Java Full Stack Developer

GitHub: https://github.com/chellapandiJ

LinkedIn: https://linkedin.com/in/chellapandi1107/

---

*Developed as a Full Stack Java learning and portfolio project.*
