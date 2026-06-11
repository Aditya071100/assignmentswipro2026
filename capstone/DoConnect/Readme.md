# 💬 DoConnect - Discussion Forum Platform

## 📖 Project Overview

DoConnect is a full-stack discussion forum application developed as part of the Wipro Training Program.

The application provides a platform where users can ask questions, participate in discussions, share knowledge, and communicate with other users. It also includes real-time chat functionality, notifications, content moderation, and duplicate question prevention to improve the overall user experience.

The project follows a layered architecture using Controllers, Services, and DTOs to ensure better maintainability and clean code organization.

---

## 🎯 Project Objectives

- Enable users to ask and answer questions
- Promote collaborative learning and knowledge sharing
- Implement admin moderation for content approval
- Provide real-time communication through chat
- Notify users about important activities
- Prevent duplicate questions from being posted
- Build a responsive and user-friendly interface

---

## 🛠️ Technology Stack

### Frontend

- React.js
- React Router DOM
- Axios
- CSS

### Backend

- Node.js
- Express.js
- Socket.io

### Database

- MongoDB
- Mongoose

### Tools & Utilities

- JWT Authentication
- Postman
- Git & GitHub

---

## 🏗️ System Architecture

```text
React Frontend
       │
       ▼
Axios API Requests
       │
       ▼
Express Routes
       │
       ▼
Controllers
       │
       ▼
Services
       │
       ▼
DTO Layer
       │
       ▼
MongoDB Database
```

---

## ✨ Features Implemented

### User Module

- User Registration
- User Login
- User Logout

### Question Module

- Add New Question
- View Questions
- Search Questions
- Delete Questions
- Duplicate Question Detection

### Answer Module

- Add Answers
- View Answers
- Answer Approval

### Admin Module

- View Pending Questions
- Approve Questions
- Moderate Discussions

### Notification Module

Notifications are automatically generated when:

- A new question is added
- A question is approved
- A new answer is added

### Chat Module

- Real-Time Chat using Socket.io
- Instant message updates

---

## 🔔 Notification Workflow

```text
New Question Added
        │
        ▼
Notification Generated

Question Approved
        │
        ▼
Notification Generated

New Answer Added
        │
        ▼
Notification Generated
```

---

## 💬 Real-Time Chat Workflow

```text
User A
   │
   ▼
Socket.io Server
   │
   ▼
User B

Messages are delivered instantly.
```

---

## 📂 Project Structure

```text
DoConnect
│
├── frontend
│   ├── components
│   ├── pages
│   ├── App.js
│   └── index.js
│
├── backend
│   ├── controllers
│   ├── services
│   ├── dto
│   ├── models
│   ├── routes
│   ├── config
│   └── server.js
│
└── README.md
```

---

## 🚀 How to Run the Project

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🧪 Application Flow

1. Register a new account
2. Login to the application
3. Ask a question
4. Admin approves the question
5. Approved question appears on Home Page
6. Users can add answers
7. Notifications are generated automatically
8. Users can communicate through real-time chat

---

## 🌟 Key Highlights

- Layered Architecture (Controller → Service → DTO)
- Real-Time Chat using Socket.io
- Notification Service
- Duplicate Question Prevention
- Admin Moderation Workflow
- MongoDB Database Integration
- Responsive User Interface
- 

Database Export

MongoDB collections have been exported and included in the database-export folder for easy data restoration.

## 👨‍💻 Developed By

**Aditya Nath Sharan**

Wipro Training Program

Full Stack Web Development Project

2026
