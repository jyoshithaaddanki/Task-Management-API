# 🚀 Task Management API

### A RESTful Backend Application for Efficient Task Management

A simple and powerful Task Management API built using Node.js, Express.js, MongoDB, and Mongoose. This project helps users create, manage, update, track, and delete tasks through RESTful API endpoints.

---

## 🌐 Live Demo

**Live API:** https://task-management-api-kine.onrender.com

**API Status:** 🟢 Live

---

## ✨ Features

- ✅ Create New Tasks
- 📋 View All Tasks
- 🔍 Search Tasks
- 📝 Update Existing Tasks
- 🗑️ Delete Tasks
- 🎯 Filter Tasks by Status
- ⚡ Manage Task Priority
- 📊 Task Summary Statistics
- 🔗 RESTful API Integration
- 🗄️ MongoDB Database Connection

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend Runtime |
| Express.js | Backend Framework |
| MongoDB | Database |
| Mongoose | Database Management |
| JavaScript | Programming Language |
| Postman | API Testing |
| Render | Cloud Deployment |
| GitHub | Version Control |

---

## 📂 Project Structure

```text
Task-Management-API/
│
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── server.js
├── package.json
├── .gitignore
└── README.md
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API Status |
| POST | `/api/tasks` | Create Task |
| GET | `/api/tasks` | Get All Tasks |
| GET | `/api/tasks/:id` | Get Task by ID |
| PUT | `/api/tasks/:id` | Update Task |
| DELETE | `/api/tasks/:id` | Delete Task |
| GET | `/api/tasks/summary` | Task Statistics |

---

## 📌 Sample JSON

```json
{
  "title": "Complete Project",
  "description": "Finish Task Management API",
  "status": "Pending",
  "priority": "High"
}
```

---

## ⚙️ Installation and Setup

**1. Clone Repository**

```bash
git clone https://github.com/jyoshithaaddanki/Task-Management-API.git
```

**2. Navigate to Project**

```bash
cd Task-Management-API
```

**3. Install Dependencies**

```bash
npm install
```

**4. Configure Environment Variables**

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb+srv://jyoshithaaddanki7_db_user:Ji8gFZ5JfpVCT3MU@cluster0.kkzzlqe.mongodb.net/taskmanagement?retryWrites=true&w=majority
```

**5. Run the Application**

```bash
npm run dev
```

Server runs at:

`http://localhost:5000`

---

## 🚀 Deployment

- Backend Hosting: Render
- Database: MongoDB
- Repository: GitHub

**Live URL:** https://task-management-api-kine.onrender.com

---

## 🎯 Project Objective

The main objective of this project is to develop a reliable backend application that demonstrates REST API development, database integration, CRUD operations, and cloud deployment.

---

## 👩‍💻 Developed By

**Jyoshitha Addanki**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/jyoshithaaddanki

---

⭐ If you find this project useful, don't forget to give it a star!

**Built with ❤️ using Node.js and MongoDB.**
