# AI-Powered Online Learning & Course Recommendation Platform

## Overview

The AI-Powered Online Learning & Course Recommendation Platform is a full-stack MERN application designed to help learners discover relevant courses based on their skills and interests. The platform provides secure user authentication, personalized course recommendations, enrollment management, and progress tracking.

This project demonstrates practical implementation of full-stack web development concepts including REST APIs, JWT authentication, MongoDB Atlas integration, recommendation logic, protected routes, and responsive frontend design.

---

## Features

### User Authentication

* User Registration
* User Login
* JWT-Based Authentication
* Protected Routes
* Secure Password Hashing with bcryptjs

### Course Management

* View Available Courses
* Browse Course Details
* Enroll in Courses
* Track Learning Progress

### Recommendation System

* Personalized Course Recommendations
* Skill-Based Matching
* Interest-Based Matching
* Excludes Already Enrolled Courses

### Progress Tracking

* Real-Time Progress Updates
* Interactive Progress Slider
* Progress Analytics
* Dashboard Statistics

### Dashboard

* Total Enrolled Courses
* Active Learning Courses
* Average Progress Percentage
* Personalized Learning Overview

### Database Integration

* MongoDB Atlas Cloud Database
* Mongoose ODM
* Scalable Data Models

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Bootstrap 5
* React Icons

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

### Database

* MongoDB Atlas
* Mongoose

### Development Tools

* Visual Studio Code
* Postman
* Git
* GitHub
* Nodemon

---

## Project Structure

```text
Online-Learning-Course-Recommendation-Platform
│
├── client
│   ├── public
│   ├── src
│   │   ├── components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── PrivateRoute.jsx
│   │   │
│   │   ├── pages
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Courses.jsx
│   │   │   ├── EnrolledCourses.jsx
│   │   │   ├── ProgressTracking.jsx
│   │   │   └── Profile.jsx
│   │   │
│   │   ├── services
│   │   │   └── api.js
│   │   │
│   │   ├── App.js
│   │   └── index.js
│   │
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── sampleData
│   ├── server.js
│   └── seeder.js
│
├── README.md
└── .gitignore
```

---

## Database Models

### User

* Name
* Email
* Password
* Skills
* Interests

### Course

* Title
* Description
* Category
* Tags
* Difficulty

### Enrollment

* User Reference
* Course Reference

### Progress

* User Reference
* Course Reference
* Progress Percentage

---

## API Endpoints

### Authentication

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register User |
| POST   | /api/auth/login    | Login User    |

### Courses

| Method | Endpoint     | Description     |
| ------ | ------------ | --------------- |
| GET    | /api/courses | Get All Courses |
| POST   | /api/courses | Create Course   |

### Enrollments

| Method | Endpoint         | Description          |
| ------ | ---------------- | -------------------- |
| POST   | /api/enrollments | Enroll in Course     |
| GET    | /api/enrollments | Get Enrolled Courses |

### Recommendations

| Method | Endpoint             | Description             |
| ------ | -------------------- | ----------------------- |
| GET    | /api/recommendations | Get Recommended Courses |

### Progress

| Method | Endpoint          | Description     |
| ------ | ----------------- | --------------- |
| GET    | /api/progress     | Get Progress    |
| PUT    | /api/progress/:id | Update Progress |

---

## Installation Guide

### Clone Repository

```bash
git clone https://github.com/your-username/Online-Learning-Course-Recommendation-Platform.git

cd Online-Learning-Course-Recommendation-Platform
```

---

### Backend Setup

```bash
cd server

npm install
```

Create a `.env` file inside the server folder.

```env
PORT=5000

MONGO_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_secret_key
```

Start Backend Server

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client

npm install
```

Start Frontend

```bash
npm start
```

---

## Application Workflow

```text
User Registration
        ↓
User Login
        ↓
JWT Authentication
        ↓
Browse Courses
        ↓
Personalized Recommendations
        ↓
Course Enrollment
        ↓
Progress Tracking
        ↓
Dashboard Analytics
```

---

## Recommendation Logic

The recommendation engine analyzes:

* User Skills
* User Interests
* Course Tags
* Course Categories

Courses are recommended when:

```text
User Skills Match Course Tags

OR

User Interests Match Course Categories
```

Already enrolled courses are automatically excluded from recommendations.

---

## Security Features

* JWT Authentication
* Password Hashing with bcryptjs
* Protected API Routes
* Secure User Sessions
* Authorization Middleware

---

## Learning Outcomes

This project demonstrates:

* Full Stack MERN Development
* REST API Development
* MongoDB Atlas Integration
* JWT Authentication
* Mongoose Relationships
* Protected Routes
* Recommendation Systems
* Frontend-Backend Integration
* Responsive UI Design
* Git and GitHub Workflow

---

## Future Enhancements

* AI-Based Recommendation Engine
* Course Ratings and Reviews
* Video Lessons
* Certificates
* Admin Dashboard
* Search and Filters
* Learning Analytics Charts
* Email Notifications
* Dark Mode
* Cloud Deployment


---

## License

This project is created for educational, learning, and portfolio purposes.
