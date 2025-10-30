# Externals-2

## MEAN Stack CRUD Application with Real-Time Analytics Dashboard

A complete full-stack application demonstrating CRUD operations with real-time analytics dashboard built with the MEAN stack (MongoDB, Express, Angular, Node.js).

### Features

- **Frontend (Angular 16)**
  - CRUD form for creating, reading, updating, and deleting students
  - Real-time analytics dashboard
  - Form validation
  - Responsive design
  - Professional UI

- **Backend (Node.js + Express)**
  - RESTful API with 5 endpoints
  - MongoDB integration with Mongoose
  - Input validation and error handling
  - CORS enabled for frontend communication
  - Production-ready code

- **Database (MongoDB)**
  - Student collection with schema validation
  - Unique email constraint
  - Age range validation (1-150)
  - Automatic timestamps

- **Analytics Dashboard**
  - Total student count
  - Average age calculation
  - Age distribution analysis
  - Min/Max age tracking
  - Real-time updates

### Project Structure

```
Externals-2/
├── frontend/                    # Angular Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── crud/           # CRUD component
│   │   │   ├── dashboard/      # Analytics component
│   │   │   ├── services/       # Data service
│   │   │   └── app.module.ts
│   │   ├── main.ts
│   │   └── styles.css
│   ├── package.json
│   └── angular.json
│
├── backend/                    # Node.js Backend
│   ├── server.js              # Main app
│   ├── config/
│   │   └── database.js        # MongoDB connection
│   ├── models/
│   │   └── Student.js         # Mongoose schema
│   ├── routes/
│   │   └── students.js        # CRUD endpoints
│   ├── package.json
│   └── .env
│
└── Documentation/              # 25+ guides
    ├── README_FINAL.md
    ├── QUICK_REFERENCE.md
    ├── EXAM_DAY_GUIDE.md
    └── ... (more guides)
```

### API Endpoints

- **GET** `/api/students` - Get all students
- **POST** `/api/students` - Create new student
- **GET** `/api/students/:id` - Get single student
- **PUT** `/api/students/:id` - Update student
- **DELETE** `/api/students/:id` - Delete student

### Technologies Used

- **Frontend**: Angular 16, TypeScript, HTML5, CSS3, RxJS
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **Tools**: npm, Git

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- npm (v9+)

### Installation

#### 1. Clone Repository
```bash
git clone https://github.com/harshak2134/Externals-2.git
cd Externals-2
```

#### 2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/mean-crud-app
PORT=3000
NODE_ENV=development
```

#### 3. Setup Frontend
```bash
cd ../frontend
npm install
```

### Running the Application

#### Terminal 1: Start MongoDB
```bash
mongosh
```

#### Terminal 2: Start Backend
```bash
cd backend
npm start
```

Expected output:
```
✅ MongoDB Connected: localhost
🚀 Server running on http://localhost:3000
```

#### Terminal 3: Start Frontend
```bash
cd frontend
npm start
```

Then open: `http://localhost:4200`

### Usage

1. **Add Student**: Fill the form and click "Create Student"
2. **View Students**: Table displays all students from database
3. **Edit Student**: Click edit button, modify, and click update
4. **Delete Student**: Click delete button to remove
5. **Analytics**: Dashboard updates in real-time

### Testing

### Step 1: Test CRUD Operations
1. Add student with name, email, age
2. See student appear in table
3. Edit student details
4. Delete student

### Step 2: Test Dashboard
1. Add multiple students
2. Check total count
3. Verify average age
4. See age distribution

### Step 3: Verify Persistence
1. Refresh page
2. Data should still appear (stored in MongoDB)

### Documentation

- `README_FINAL.md` - Project delivery summary
- `QUICK_REFERENCE.md` - Quick exam reference
- `EXAM_DAY_GUIDE.md` - Complete exam preparation
- `ARCHITECTURE_DIAGRAMS.md` - System architecture
- `BUG_FIX_STUDENT_CREATE.md` - Bug fixes documentation
- And 20+ more guides for reference

### Troubleshooting

**Students not appearing?**
- Hard refresh: Ctrl+Shift+R
- Check browser console (F12)
- Verify backend running on port 3000

**Backend won't start?**
- Check MongoDB is running
- Verify port 3000 available
- Check .env file configuration

**CORS errors?**
- Backend CORS already configured
- Restart backend if needed

### Key Features Demonstrated

✅ Full-stack MEAN architecture
✅ RESTful API design
✅ MongoDB integration with Mongoose
✅ Angular component communication
✅ Real-time data updates
✅ Form validation (client & server)
✅ Error handling
✅ Professional UI/UX

### Author

Vivek Kumar

### Status

✅ Production Ready
✅ All tests passing
✅ Complete documentation
✅ Ready for exam demonstration

### License

ISC

---

**Last Updated**: October 30, 2025
**Version**: 1.0.0
**Status**: Complete and Ready
