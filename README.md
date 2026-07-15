# 🚀 Employee Management System

A modern Employee Management System built using **React, Vite, Node.js, Express.js, and MongoDB-ready architecture**. The application provides separate dashboards for Admin and Employees, enabling efficient task assignment and tracking.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-purple?logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Ready-green?logo=mongodb)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📌 Features

### 👨‍💼 Admin Dashboard

- Secure Admin Login
- View Employee Dashboard
- Create New Tasks
- Assign Tasks to Employees
- Monitor Employee Progress
- Track Active, Completed & Failed Tasks
- Logout Functionality

### 👨‍💻 Employee Dashboard

- Secure Employee Login
- View Assigned Tasks
- Accept New Tasks
- Complete Assigned Tasks
- View Task Statistics
- Logout Functionality

---

## 🛠 Tech Stack

### Frontend

- React.js
- Vite
- JavaScript (ES6+)
- Context API
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- REST APIs
- dotenv

### Database

- MongoDB (Ready for Integration)
- Local Mock Data (Current Version)

---

## 📂 Project Structure

```
Employee-Management-System
│
├── src
│   ├── assets
│   ├── components
│   │   ├── Auth
│   │   ├── Dashboard
│   │   ├── TaskList
│   │   └── Others
│   │
│   ├── context
│   ├── utils
│   ├── App.jsx
│   └── main.jsx
│
├── server.js
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Installation
Move into the project directory

```bash
cd Employee-Management-System
```

Install dependencies

```bash
npm install
```

Start the application

```bash
npm run dev
```

The application will run on

```
Frontend : http://localhost:5173
Backend  : http://localhost:5000
```

---

## 🔑 Demo Credentials

### Admin

```
Email    : admin@example.com
Password : 123
```

### Employees

| Employee | Email | Password |
|----------|-------|----------|
| Anil | anil@example.com | 123 |
| Raj | raj@example.com | 123 |
| Anuj | anuj@example.com | 123 |
| Priya | priya@example.com | 123 |
| Ankita | ankita@example.com | 123 |

---

## 📡 API Endpoints

### Health Check

```
GET /api/health
```

### Login

```
POST /api/auth/login
```

### Get Employees

```
GET /api/employees
```

### Update Employee

```
PUT /api/employees/:id
```

---

## 📸 Screenshots

### Login Page

> Add screenshot here

### Admin Dashboard

> Add screenshot here

### Employee Dashboard

> Add screenshot here

---



## 📚 Learning Outcomes

This project demonstrates:

- React Fundamentals
- Context API
- Component-Based Architecture
- REST API Integration
- Express.js Backend Development
- Authentication Flow
- State Management
- Responsive UI Design
- CRUD Operations
- Client-Server Communication

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 👨‍💻 Author

**Ritik Pandey**

- GitHub: https://github.com/RitikPandey8922
- LinkedIn: https://www.linkedin.com/in/ritik-pandey/

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!

