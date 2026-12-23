# 🚀 TaskPilot – Task Management System

TaskPilot is a REST API-based Task Management System developed using Node.js, Express.js, and MongoDB.

It helps users manage daily tasks by creating, viewing, updating, deleting, searching, filtering, and sorting tasks.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Nodemon
- Postman

## ✨ Features

- Create a new task
- View all tasks
- View task by ID
- Update existing tasks
- Delete tasks
- Filter tasks by status
- Filter tasks by priority
- Search tasks by title
- Sort tasks by date
- View task statistics

## 📂 Project Structure

```text
TaskPilot/
├── config/
│   └── db.js
├── models/
│   └── taskModel.js
├── controllers/
│   └── taskController.js
├── routes/
│   └── taskRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── .env.example
├── .gitignore
├── README.md
├── package.json
└── server.js
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/kirthigamuthaya-ship-it/TaskPilot.git
```

### 2. Open Project Folder

```bash
cd TaskPilot
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables


```

### 5. Start the Server
### 4. Configure Environment Variables

Create a `.env` file in the project folder.

Add the following details:

PORT=5000

mongodb+srv://kirthigamuthaya_db_user:<db_password>@cluster0.ou7fqtt.mongodb.net/

Replace the placeholders with your MongoDB Atlas credentials.

Note: Never upload your actual `.env` file or database password to GitHub.
```bash
npm run dev
```

Server runs at:

`http://localhost:5000`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Get task statistics |

## 📌 Task Properties

- Title
- Description
- Status
- Priority
- Due Date
- Created At
- Updated At

## 🧪 Testing

All API endpoints are tested using Postman.

## 👩‍💻 Developer

Kirthiga M

B.Tech Biotechnology

## 📄 License

MIT License
