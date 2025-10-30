# 📡 Backend API Endpoints & Architecture

## Backend Integration Points

The Angular frontend is ready to call these endpoints from Node.js backend.

---

## API Endpoints (To Implement in Part 2)

### 1. Get All Students
```
GET /api/students

Response:
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 20
  }
]
```

### 2. Create Student
```
POST /api/students

Request Body:
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "age": 22
}

Response:
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "age": 22
}
```

### 3. Update Student
```
PUT /api/students/:id

Request Body:
{
  "name": "Jane Updated",
  "email": "jane.new@example.com",
  "age": 23
}

Response:
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Jane Updated",
  "email": "jane.new@example.com",
  "age": 23
}
```

### 4. Delete Student
```
DELETE /api/students/:id

Response:
{
  "message": "Student deleted successfully"
}
```

### 5. Get Prediction (Optional - ML)
```
POST /api/predict

Request Body:
{
  "studentId": "507f1f77bcf86cd799439011",
  "age": 20,
  "score": 85
}

Response:
{
  "prediction": 0.92,
  "confidence": 0.95,
  "recommendation": "On track for success"
}
```

---

## CORS Configuration

In Node.js/Express, enable CORS:
```javascript
const cors = require('cors');

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));
```

---

## Error Handling

Expected error responses:

```javascript
// 400 - Bad Request
{ error: "All fields are required" }

// 404 - Not Found
{ error: "Student not found" }

// 500 - Server Error
{ error: "Internal server error" }
```

---

## MongoDB Models

### Student Schema
```javascript
{
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    required: true,
    min: 1,
    max: 150
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

---

## Node.js + Express Setup (Example)

```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/mean-crud-app');

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  createdAt: { type: Date, default: Date.now }
});

const Student = mongoose.model('Student', studentSchema);

// Routes
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ML Prediction Endpoint (calls Python microservice)
app.post('/api/predict', async (req, res) => {
  try {
    const axios = require('axios');
    const response = await axios.post(
      'http://localhost:5000/ml/predict',
      req.body
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

---

## Python Flask Microservice (Example)

```python
from flask import Flask, request, jsonify
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import pickle

app = Flask(__name__)

# Load pre-trained model
model = pickle.load(open('model.pkl', 'rb'))

@app.route('/ml/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        
        # Prepare features
        features = np.array([[data['age'], data['score']]])
        
        # Make prediction
        prediction = model.predict(features)
        confidence = model.predict_proba(features)
        
        return jsonify({
            'prediction': float(prediction[0]),
            'confidence': float(confidence[0][1]),
            'recommendation': 'On track' if prediction[0] > 0.5 else 'Needs support'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000)
```

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────┐
│           Angular Frontend (4200)                │
│  - CRUD Form                                    │
│  - Student Table                                │
│  - Analytics Dashboard                          │
└──────────────────┬──────────────────────────────┘
                   │
                   │ HTTP/REST
                   │
┌──────────────────▼──────────────────────────────┐
│      Node.js + Express Backend (3000)            │
│  - API Routes                                   │
│  - Business Logic                               │
│  - MongoDB Connection                           │
│  - Python Microservice Caller                   │
└──────────────┬─────────────────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
┌───▼──────────┐    ┌─────▼──────────────┐
│  MongoDB     │    │  Python Flask (5000)
│  Database    │    │  - ML Models        
│  - Students  │    │  - Predictions      
└──────────────┘    └─────────────────────┘
```

---

## Required npm Packages

```json
{
  "dependencies": {
    "express": "^4.18.0",
    "mongoose": "^7.0.0",
    "cors": "^2.8.5",
    "axios": "^1.4.0",
    "body-parser": "^1.20.0"
  }
}
```

---

## Testing the API

### Using cURL
```bash
# Get all students
curl http://localhost:3000/api/students

# Create student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","age":20}'

# Update student
curl -X PUT http://localhost:3000/api/students/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@test.com","age":21}'

# Delete student
curl -X DELETE http://localhost:3000/api/students/507f1f77bcf86cd799439011
```

---

## Configuration Notes

- **Frontend:** http://localhost:4200
- **Backend:** http://localhost:3000
- **MongoDB:** mongodb://localhost:27017
- **Python Microservice:** http://localhost:5000

All configured in `data.service.ts`

---

Good luck building the backend! 🚀
