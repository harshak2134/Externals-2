# START HERE - Backend Quick Start (5 minutes)

## Prerequisites
- **MongoDB** installed and running locally, OR MongoDB Atlas account (cloud)
- **Node.js** installed on your machine

## Setup Backend (First Time Only)

### Step 1: Open PowerShell Terminal
```powershell
cd "d:\Programing Files(college)\WPD class\vivek Externals\backend"
```

### Step 2: Install Dependencies (First Time)
```powershell
npm install
```

This will install:
- ✅ express - Web framework
- ✅ mongoose - MongoDB connector
- ✅ cors - Enable frontend requests
- ✅ body-parser - Parse JSON
- ✅ dotenv - Environment variables

### Step 3: Start MongoDB (Do This First!)

**Option A: Local MongoDB**
```powershell
# Open new terminal and run:
mongosh
```

**Option B: Use MongoDB Atlas (Cloud)**
- Create account at https://www.mongodb.com/cloud/atlas
- Update MONGODB_URI in `.env` file with your connection string

### Step 4: Start Backend Server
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

**✅ Backend is now running!**

## Run Both Frontend & Backend

Open **2 terminals**:

**Terminal 1 - Backend:**
```powershell
cd "d:\Programing Files(college)\WPD class\vivek Externals\backend"
npm start
```

**Terminal 2 - Frontend (already running):**
```powershell
cd "d:\Programing Files(college)\WPD class\vivek Externals\frontend"
npm start
```

Then open: `http://localhost:4200`

## Test It

1. Add a student using the form
2. See it appear in the table
3. Edit/Delete students
4. Watch analytics dashboard update in real-time
5. Refresh page → Students still there (saved in MongoDB)

## File Overview

| File | Purpose |
|------|---------|
| `server.js` | Main Express app - all routes start here |
| `models/Student.js` | MongoDB schema - defines student structure |
| `config/database.js` | MongoDB connection setup |
| `routes/students.js` | All CRUD endpoints (GET, POST, PUT, DELETE) |
| `.env` | MongoDB URL and port configuration |

## Endpoints Available

```
GET    /api/students              → Get all students
POST   /api/students              → Create new student
GET    /api/students/:id          → Get single student
PUT    /api/students/:id          → Update student
DELETE /api/students/:id          → Delete student
```

## Troubleshooting

❌ **"ECONNREFUSED 127.0.0.1:27017"**
→ MongoDB not running. Start mongosh or check .env

❌ **"Port 3000 already in use"**
→ Change PORT in .env file

❌ **"CORS error in browser"**
→ Backend already configured for frontend, restart backend

❌ **"E11000 duplicate key error"**
→ Email already exists, use different email

## Your Exam Setup

**Everything is ready!**

When you demo:
1. Start MongoDB
2. Start backend (`npm start`)
3. Start frontend (`npm start`)
4. Open http://localhost:4200
5. Show CRUD operations working
6. Show analytics dashboard updating
7. Explain: Frontend → Backend → MongoDB → Dashboard

**That's the complete MEAN stack!**

---

Need more details? See:
- `BACKEND_SETUP.md` - Detailed backend setup
- `TESTING_GUIDE.md` - How to test each endpoint
- `MEAN_COMPLETE_GUIDE.md` - Full architecture explained
