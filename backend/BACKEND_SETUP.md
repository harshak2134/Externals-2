# Backend Setup Guide

## Quick Start

### 1. Install MongoDB (Local)
You need MongoDB running on your machine:

**Windows:**
- Download MongoDB Community from: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (Cloud): https://www.mongodb.com/cloud/atlas

**Check if MongoDB is running:**
```powershell
mongosh
# Should show: mongodb [direct: primary]
```

### 2. Install Dependencies
```powershell
cd "d:\Programing Files(college)\WPD class\vivek Externals\backend"
npm install
```

### 3. Start the Backend Server
```powershell
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running on http://localhost:3000
📍 API Base URL: http://localhost:3000/api
📚 Students Endpoint: http://localhost:3000/api/students
```

## API Endpoints

### GET /api/students
Get all students
```
Response:
{
  "success": true,
  "count": 3,
  "data": [
    { "_id": "...", "name": "John", "email": "john@example.com", "age": 20 },
    ...
  ]
}
```

### POST /api/students
Create a new student
```
Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 20
}

Response:
{
  "success": true,
  "message": "Student created successfully",
  "data": { "_id": "...", "name": "John Doe", ... }
}
```

### GET /api/students/:id
Get a single student by ID
```
Response:
{
  "success": true,
  "data": { "_id": "...", "name": "John", ... }
}
```

### PUT /api/students/:id
Update a student
```
Request Body:
{
  "name": "John Updated",
  "email": "john@example.com",
  "age": 21
}

Response:
{
  "success": true,
  "message": "Student updated successfully",
  "data": { "_id": "...", "name": "John Updated", ... }
}
```

### DELETE /api/students/:id
Delete a student
```
Response:
{
  "success": true,
  "message": "Student deleted successfully",
  "data": { "_id": "...", ... }
}
```

## File Structure
```
backend/
├── server.js                 # Main server file
├── package.json              # Dependencies
├── .env                       # Environment variables
├── .gitignore                # Git ignore rules
├── config/
│   └── database.js           # MongoDB connection
├── models/
│   └── Student.js            # Student schema
└── routes/
    └── students.js           # CRUD endpoints
```

## Troubleshooting

**Error: connect ECONNREFUSED 127.0.0.1:27017**
- MongoDB is not running
- Solution: Start MongoDB server or use MongoDB Atlas

**Error: E11000 duplicate key error**
- Email already exists in database
- Solution: Use a unique email address

**Port 3000 already in use**
- Another app is using port 3000
- Solution: Change PORT in .env file
