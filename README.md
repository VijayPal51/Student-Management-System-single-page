# 🎓 Student Management System (MERN Stack)

A full-stack web application designed to manage student records through a modern and responsive interface. The system allows administrators to add, view, and delete student information while demonstrating seamless communication between the frontend, backend, and database layers.

This project was built to gain hands-on experience with MERN stack development, RESTful APIs, database management, and full-stack application architecture.

---

## 🚀 Project Highlights

* Full-stack MERN architecture
* REST API integration
* Student record management
* MongoDB database connectivity
* Responsive user interface
* Real-time CRUD operations
* Clean and modular code structure
* Git & GitHub version control

---

## 📌 Features

### Student Management

* Add new student records
* View all registered students
* Delete student records
* Automatic database updates

### Frontend Features

* Responsive design
* Dynamic data rendering
* API integration using Axios
* Component-based architecture

### Backend Features

* RESTful API development
* Express.js server setup
* MongoDB integration using Mongoose
* JSON-based data exchange

### Database Features

* Student data storage
* Document-based database design
* Schema validation using Mongoose

---

## 🛠️ Technology Stack

### Frontend

* React.js
* Vite
* Axios
* CSS3

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose ODM

### Development Tools

* Visual Studio Code
* Postman
* MongoDB Compass
* Nodemon
* Git
* GitHub

---

## 🏗️ System Architecture

```text
User Interface (React + Vite)
            │
            ▼
      Axios Requests
            │
            ▼
     Express REST APIs
            │
            ▼
       Mongoose ODM
            │
            ▼
         MongoDB
```

---

## 📂 Project Structure

```text
STUDENT_MS
│
├── backend
│   ├── Controllers
│   ├── Models
│   ├── Routes
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/VijayPal51/Student-Management-System-single-page.git
```

### Navigate to Project

```bash
cd Student-Management-System-single-page
```

---

# Backend Setup

### Move to Backend Folder

```bash
cd backend
```

### Install Dependencies

```bash
npm install
```

### Create Environment File

Create a `.env` file:

```env
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
PORT=5000
```

### Run Backend Server

```bash
npm start
```

Expected Output:

```text
MongoDB Connected
Server running on port 5000
```

---

# Frontend Setup

Open a new terminal.

### Move to Frontend Folder

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Start Frontend

```bash
npm run dev
```

Expected Output:

```text
Local: http://localhost:5173/
```

Open:

```text
http://localhost:5173
```

---

## 🔗 API Endpoints

### Get All Students

```http
GET /students
```

### Add Student

```http
POST /students
```

### Delete Student

```http
DELETE /students/:id
```

---

## 📸 Application Workflow

1. User enters student details.
2. React frontend sends request using Axios.
3. Express API receives request.
4. Mongoose processes database operations.
5. MongoDB stores or retrieves data.
6. Updated data is displayed instantly on the frontend.

---

## 🎯 Skills Demonstrated

* Full Stack Web Development
* React Development
* REST API Development
* MongoDB Database Design
* Backend Development with Node.js
* State Management
* CRUD Operations
* API Integration
* Git Version Control
* Client-Server Architecture

---

## 🔮 Future Enhancements

The project is designed to evolve into a complete academic management portal.

Planned features:

* User Authentication (JWT)
* Admin Dashboard
* Student Login Portal
* Faculty Login Portal
* Attendance Management
* Result Management
* Fee Management System
* Student Profile Uploads
* Cloudinary Integration
* MongoDB Atlas Integration
* Role-Based Access Control
* Notifications Module
* Analytics Dashboard
* Cloud Deployment (Vercel + Render)

---

## 📚 Learning Outcomes

This project helped in understanding:

* How frontend and backend communicate
* RESTful API architecture
* MongoDB database operations
* Express routing and middleware
* React component lifecycle
* Real-world project structure
* Full-stack application workflow

---

## 👨‍💻 Author

**Vijay Pal**

GitHub: https://github.com/VijayPal51

---

## ⭐ Project Status

Current Version: **v1.0**

This project serves as the foundation for a larger cloud-based Student Management Portal that will include authentication, attendance tracking, fee management, result processing, document storage, and deployment on cloud platforms.

