# Backend Testing Guide

## Test Each Endpoint Using Browser or Postman

### Option 1: Using Browser (Easiest)

**1. Test GET /api/students**
```
URL: http://localhost:3000/api/students
Expected: Empty array [] if no students yet
```

### Option 2: Using PowerShell

**1. Test GET - Fetch all students**
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:3000/api/students" -Method GET
$response.Content
```

**2. Test POST - Create a student**
```powershell
$body = @{
    name = "John Doe"
    email = "john@example.com"
    age = 20
} | ConvertTo-Json

$response = Invoke-WebRequest `
  -Uri "http://localhost:3000/api/students" `
  -Method POST `
  -Headers @{"Content-Type" = "application/json"} `
  -Body $body

$response.Content
```

**3. Test PUT - Update a student**
```powershell
# First, get the student ID from GET request above, then:
$studentId = "66c5a1b2c3d4e5f6g7h8i9j0"

$body = @{
    name = "John Updated"
    email = "john@example.com"
    age = 21
} | ConvertTo-Json

$response = Invoke-WebRequest `
  -Uri "http://localhost:3000/api/students/$studentId" `
  -Method PUT `
  -Headers @{"Content-Type" = "application/json"} `
  -Body $body

$response.Content
```

**4. Test DELETE - Remove a student**
```powershell
$studentId = "66c5a1b2c3d4e5f6g7h8i9j0"

$response = Invoke-WebRequest `
  -Uri "http://localhost:3000/api/students/$studentId" `
  -Method DELETE

$response.Content
```

### Option 3: Frontend Integration Test

1. Keep backend running: `npm start`
2. Open Angular frontend: `http://localhost:4200`
3. Add student form → Sends POST request to backend
4. View table → Shows GET request response
5. Edit student → Sends PUT request to backend
6. Delete student → Sends DELETE request to backend
7. Dashboard updates → Receives data from backend

## Debugging Tips

**Check if backend is running:**
```powershell
# In new terminal:
curl http://localhost:3000
```

**Check MongoDB connection:**
```powershell
mongosh
# In mongosh shell:
use mean-crud-app
db.students.find()
```

**View server logs:**
- Look at terminal where you ran `npm start`
- You'll see request logs and any errors

**Common Issues:**

✅ Backend runs, frontend makes request → Check CORS
✅ No students appear → Check MongoDB connection
✅ Create student fails → Check email uniqueness
✅ Edit/Delete fails → Check student ID format

## Success Indicators

1. ✅ GET request returns array of students
2. ✅ POST request creates new student with _id
3. ✅ PUT request updates student fields
4. ✅ DELETE request removes student
5. ✅ Frontend form submits successfully
6. ✅ Dashboard shows student count and analytics
7. ✅ No CORS errors in browser console
