# Task Management API

A RESTful Task Management API built using **Node.js, Express.js, MongoDB, and Mongoose**. It allows users to create, view, update, delete, search, and manage tasks efficiently.

## Features

- Create new tasks
- Retrieve all tasks
- Get a task by ID
- Update existing tasks
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title or description
- Sort tasks
- View task summary statistics
- Input validation and error handling
- MongoDB database integration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- REST API
- Postman

## Project Structure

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
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/jyoshithaaddanki/Task-Management-API.git
```

2. Open the project folder:

```bash
cd Task-Management-API
```

3. Install dependencies:

```bash
npm install
```

4. Configure the `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the development server:

```bash
npm run dev
```

The API will run at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/summary` | Get task statistics |

## Sample Task Data

```json
{
  "title": "Complete project",
  "description": "Finish the Task Management API",
  "status": "Pending",
  "priority": "High"
}
```

## Task Status

- Pending
- In Progress
- Completed

## Task Priority

- Low
- Medium
- High

## Developer

**Jyoshitha Addanki**

GitHub: https://github.com/jyoshithaaddanki

## License

This project is created for educational purposes as part of the SheBuilds Milestone Projects.
