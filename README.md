# Student Attendance Management System

A comprehensive Node.js backend system for managing student attendance, built with Express.js, Sequelize ORM, and MySQL.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Configuration](#database-configuration)
- [Installation](#installation)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [Models](#models)
- [Controllers](#controllers)
- [Routes](#routes)
- [Middleware](#middleware)
- [Utilities](#utilities)
- [Error Handling](#error-handling)
- [Telegram Integration](#telegram-integration)
- [CORS Configuration](#cors-configuration)
- [Development](#development)
- [License](#license)

## Features

- **Student Management**: Create, read, update, delete students with pagination support
- **Class Management**: Manage classes and their relationships with students
- **Teacher Management**: Handle teacher information and assignments
- **Subject Management**: Manage subjects and their relationships with classes and teachers
- **Attendance Tracking**: Record and retrieve attendance by student, teacher, subject, or date
- **User Authentication**: Admin login with JWT tokens
- **CSV Upload**: Bulk import functionality for students
- **Telegram Notifications**: Send attendance notifications via Telegram
- **API Documentation**: Well-structured RESTful API with consistent responses

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Sequelize** - ORM for database management
- **MySQL** - Relational database
- **JWT** - JSON Web Token for authentication
- **Multer** - File upload handling
- **CSV Parser** - CSV file processing
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development server with auto-reload

## Project Structure

```
student_att/
├── app.js                    # Express application entry point
├── package.json              # Project dependencies and scripts
├── bin/
│   └── www                   # Server startup file
├── config/
│   ├── authConfig.js         # Authentication configuration
│   ├── chat-controller.js    # Chat controller for Telegram
│   ├── database.js           # Database connection configuration
│   └── migrate.js            # Database migration script
├── controllers/
│   ├── attendance.controller.js    # Attendance operations
│   ├── auth.controller.js          # Authentication operations
│   ├── class.controller.js         # Class operations
│   ├── student.controller.js       # Student operations
│   ├── subject.controller.js       # Subject operations
│   ├── teacher.controller.js       # Teacher operations
│   └── upload.csv.controller.js    # CSV upload operations
├── middlewares/
│   ├── auth.js               # Authentication middleware
│   └── auth.middleware.js    # Additional authentication checks
├── models/
│   ├── index.model.js        # Model relationships and exports
│   ├── attendance.model.js   # Attendance model
│   ├── class.model.js        # Class model
│   ├── student.model.js      # Student model
│   ├── subject.model.js      # Subject model
│   ├── teacher.model.js      # Teacher model
│   └── user.model.js         # User model
├── routes/
│   ├── attendance.route.js   # Attendance routes
│   ├── auth.route.js         # Authentication routes
│   ├── authRoutes.js         # Alternative authentication routes
│   ├── class.route.js        # Class routes
│   ├── student.route.js      # Student routes
│   ├── subject.route.js      # Subject routes
│   └── teacher.route.js      # Teacher routes
├── service/
│   └── telegramService.js    # Telegram API integration
├── utils/
│   ├── ApiError.util.js      # API error utility
│   └── ApiResponse.util.js   # API response utility
├── views/                    # Jade template views
├── public/                   # Static files
└── uploads/                  # Uploaded files storage
```

## Database Configuration

The system uses MySQL with Sequelize ORM. Configuration can be found in `config/database.js`:

```javascript
const { Sequelize } = require("sequelize");
const sequelize = new Sequelize(
  "attendance_sv3",      // Database name
  "root",                // Username
  "",                    // Password
  {
    host: "localhost",   // Host
    dialect: "mysql",    // Database dialect
    logging: false,      // Disable logging
  },
);
```

## Installation

1. **Clone the repository**

2. **Install dependencies**
   ```bash
   cd student_att
   npm install
   ```

3. **Create and configure the database**
   - Create a MySQL database named `attendance_sv3`
   - Update `config/database.js` with your database credentials if needed

4. **Start the server**
   ```bash
   npm run dev  # Development with nodemon
   or
   npm start    # Production
   ```

## API Endpoints

All API endpoints are prefixed with `/v1/api/`.

### Student Endpoints

- `GET /students` - Get all students with pagination
- `GET /students/:id` - Get student by ID
- `GET /students/class/:classname` - Get students by class
- `POST /students` - Create new student
- `PUT /students/:studentid` - Update student
- `DELETE /students/:studentid` - Delete student

### Class Endpoints

- `GET /classes` - Get all classes
- `GET /classes/:id` - Get class by ID
- `POST /classes` - Create new class
- `PUT /classes/:classid` - Update class
- `DELETE /classes/:classid` - Delete class

### Teacher Endpoints

- `GET /teachers` - Get all teachers
- `GET /teachers/:id` - Get teacher by ID
- `POST /teachers` - Create new teacher
- `PUT /teachers/:teacherid` - Update teacher
- `DELETE /teachers/:teacherid` - Delete teacher

### Subject Endpoints

- `GET /subjects` - Get all subjects
- `GET /subjects/:id` - Get subject by ID
- `POST /subjects` - Create new subject
- `PUT /subjects/:subjectid` - Update subject
- `DELETE /subjects/:subjectid` - Delete subject

### Attendance Endpoints

- `GET /attendances` - Get all attendance records
- `GET /attendances/:id` - Get attendance by ID
- `GET /attendances/student/:studentid` - Get attendance by student
- `GET /attendances/teacher/:teacherid` - Get attendance by teacher
- `GET /attendances/subject/:subjectid` - Get attendance by subject
- `GET /attendances/date/:date` - Get attendance by date
- `POST /attendances` - Create new attendance record
- `PUT /attendances/:attendentid` - Update attendance
- `DELETE /attendances/:attendentid` - Delete attendance

### Authentication Endpoints

- `POST /auth/login` - Admin login
- `GET /auth/me` - Get current user information

### CSV Upload Endpoint

- `POST /upload/csv` - Upload CSV file of students

### Telegram Endpoint

- `POST /product-order` - Send order notifications to Telegram

## Authentication

The system uses JWT (JSON Web Tokens) for authentication.

### Login

```http
POST /v1/api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "123"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "admin",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}
```

### Protected Routes

Add the JWT token to the Authorization header:

```http
Authorization: Bearer <your-token-here>
```

## Models

### Student
- `studentid` (PK) - Student ID
- `studentnamekh` - Khmer name
- `studentname` - English name
- `gender` - Gender
- `classid` (FK) - Class ID

### Class
- `classid` (PK) - Class ID
- `classname` - Class name

### Teacher
- `teacherid` (PK) - Teacher ID
- `teachername` - Teacher name

### Subject
- `subjectid` (PK) - Subject ID
- `subjectname` - Subject name

### Attendance
- `attendentid` (PK) - Attendance ID
- `studentid` (FK) - Student ID
- `teacherid` (FK) - Teacher ID
- `subjectid` (FK) - Subject ID
- `att_date` - Attendance date
- `att_status` - Attendance status (Present/Absent/Late)

### User
- `id` (PK) - User ID
- `username` - Username
- `password` - Password (hashed)
- `role` - User role

## Controllers

Each controller follows a consistent pattern:

```javascript
// Example: student.controller.js
exports.getStudents = async (req, res, next) => {
  try {
    // Logic to fetch students with pagination
    ApiResponse.success(res, data, "Students fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};
```

Controllers handle business logic, data validation, and error handling.

## Routes

Routes define API endpoints and map them to controller functions:

```javascript
// Example: student.route.js
const express = require("express");
const router = express.Router();
const studentController = require("../controllers/student.controller");

router.get("/students", studentController.getStudents);
router.get("/students/:id", studentController.getStudentsById);
// ... other routes

module.exports = router;
```

## Middleware

### Authentication Middleware

Checks for valid JWT token:

```javascript
// auth.middleware.js
const jwt = require("jsonwebtoken");
const authConfig = require("../config/authConfig");

const authenticateJWT = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ error: "Access denied" });
  }

  try {
    const verified = jwt.verify(token, authConfig.JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ error: "Invalid token" });
  }
};
```

## Utilities

### ApiResponse

Standardizes API responses:

```javascript
// ApiResponse.util.js
class ApiResponse {
  static success(res, data, message = "Success") {
    res.status(200).json({
      success: true,
      data,
      message,
    });
  }
}
```

### ApiError

Standardizes error responses:

```javascript
// ApiError.util.js
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }

  static internal(message) {
    return new ApiError(500, message);
  }

  static badRequest(message) {
    return new ApiError(400, message);
  }

  // ... other error types
}
```

## Error Handling

Centralized error handling in `app.js`:

```javascript
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};
  
  res.status(err.status || 500);
  res.render("error");
});
```

## Telegram Integration

The system supports sending notifications to Telegram:

```javascript
// telegramService.js
const axios = require("axios");
require("dotenv").config();

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

exports.sendProductOrder = async (orderData) => {
  const message = `New order:\n${JSON.stringify(orderData)}`;
  
  const response = await axios.post(
    `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
    }
  );
  
  return response.data;
};
```

## CORS Configuration

Allows cross-origin requests:

```javascript
app.use(
  cors({
    origin: "*",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    preflightContinue: false,
    optionsSuccessStatus: 204,
  }),
);
```

## Development

### Environment Variables

Create a `.env` file:

```env
TELEGRAM_BOT_TOKEN=your-telegram-bot-token
TELEGRAM_CHAT_ID=your-chat-id
```

### Nodemon

Development server with auto-reload:

```bash
npm run dev
```

## License

This project is licensed under the MIT License.
