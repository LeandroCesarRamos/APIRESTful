# 🚀 TypeScript RESTful API

> A comprehensive task management API built with TypeScript, Express.js, and modern development practices

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![API](https://img.shields.io/badge/REST-API-orange?style=for-the-badge)

## 📋 Overview

This project showcases a production-ready RESTful API developed with **TypeScript** and **Express.js**, demonstrating enterprise-level backend development practices. The API features comprehensive task management functionality with full CRUD operations, robust type safety, and professional error handling.

## ✨ Features

- 🔐 **Type-Safe Development** - Full TypeScript implementation with strict typing
- 📝 **Task Management** - Complete CRUD operations for task entities
- 🎯 **RESTful Architecture** - Clean, standardized API endpoints
- 🛡️ **Error Handling** - Comprehensive error management system
- 🎨 **Interactive UI** - Beautiful demo interface with portfolio-themed design
- 📱 **Responsive Design** - Mobile-friendly demonstration interface
- 🧪 **Live Testing** - Real-time API interaction capabilities

## 🛠️ Tech Stack

- **Backend:** Node.js + Express.js
- **Language:** TypeScript
- **Data Handling:** In-memory storage with UUID generation
- **Frontend Demo:** HTML5 + CSS3 + Vanilla JavaScript
- **Styling:** Custom CSS with portfolio color scheme

## 🚦 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | 📋 Retrieve all tasks |
| `GET` | `/api/tasks/:id` | 🔍 Get specific task by ID |
| `POST` | `/api/tasks` | ➕ Create new task |
| `PUT` | `/api/tasks/:id` | ✏️ Update existing task |
| `DELETE` | `/api/tasks/:id` | 🗑️ Delete task |

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd APIRESTful
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Compile TypeScript**
   ```bash
   npm run build
   # or
   npx tsc
   ```

4. **Start the server**
   ```bash
   npm start
   # or
   node dist/server.js
   ```

5. **Access the API**
   - API Base URL: `http://localhost:3000`
   - Interactive Demo: Open `index.html` in your browser

## 💻 Usage Examples

### Creating a Task
```javascript
fetch('http://localhost:3000/api/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'Learn TypeScript',
    description: 'Master TypeScript for backend development',
    completed: false
  })
})
```

### Retrieving Tasks
```javascript
fetch('http://localhost:3000/api/tasks')
  .then(response => response.json())
  .then(tasks => console.log(tasks));
```

## 🏗️ Project Structure

```
APIRESTful/
├── 📁 src/
│   ├── 📄 server.ts          # Main server configuration
│   ├── 📄 types.ts           # TypeScript interfaces
│   └── 📄 routes.ts          # API route handlers
├── 📁 dist/                  # Compiled JavaScript files
├── 📄 index.html             # Interactive demo interface
├── 📄 package.json           # Project dependencies
├── 📄 tsconfig.json          # TypeScript configuration
└── 📄 README.md              # This file
```

## 🎯 Key Features Demonstrated

- **🔧 TypeScript Interfaces** - Strongly typed data models
- **🌐 Express Middleware** - CORS handling and JSON parsing
- **📊 Data Validation** - Input validation and sanitization
- **🎨 Professional UI** - Portfolio-themed demonstration interface
- **📱 Responsive Design** - Mobile-optimized user experience
- **⚡ Real-time Updates** - Dynamic content management

## 🎨 Design Philosophy

This project follows a **portfolio-themed design** with carefully selected colors:
- 🌙 **Background:** `#181a20` (Dark slate)
- 🔵 **Primary:** `#60BADB` (Sky blue)
- 🟡 **Accent:** `#ffb347` (Warm orange)
- ⚪ **Text:** `#f5f6fa` (Light gray)

## 🤝 Contributing

This is a portfolio project, but suggestions and improvements are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📄 License

This project is part of Leandro Ramos' professional portfolio.

## 👤 Author

**Leandro Ramos**
- 💼 [Portfolio Website](https://leandrocesarramos.github.io/Portfolio-Website/)
- 💻 [GitHub](https://github.com/LeandroCesarRamos)
- 💼 [LinkedIn](https://www.linkedin.com/in/leandrocesarramos/)

---

⭐ **If you found this project helpful, please give it a star!**