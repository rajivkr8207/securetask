# 🔐 SecureTask – Full Stack Authentication-Based Task Management System

SecureTask is a full-stack task management application that provides secure user authentication and authorization with complete CRUD operations for managing personal tasks.  
The system is built using modern web technologies and follows industry-standard security practices.

---

## 🚀 Features

- User Registration & Login
- JWT Authentication with HTTP-Only Cookies
- Secure Logout
- Protected Routes (Frontend & Backend)
- Create, Read, Update, Delete (CRUD) Todos
- Responsive UI
- Global Authentication State using Context API
- Middleware-based Route Protection

---

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- Tailwind CSS
- Axios
- Context API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- Cookie Parser
- CORS


---

## 🔑 Authentication Flow

1. User logs in with (username or email) & password  
2. Backend verifies credentials  
3. JWT token is generated  
4. Token stored in HTTP-only cookie  
5. Frontend sends requests with credentials  
6. Middleware validates token before allowing access  

---

## ⚙️ Installation & Setup

### Clone Repository
```bash
git clone https://github.com/rajivkr8207/securetask.git
```

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Create .env file:
```
PORT=8000
MONGODB=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Frontend Setup
```bash
cd  frontend
npm install 
npm run dev
```