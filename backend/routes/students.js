// Import express for routing
const express = require('express');
const router = express.Router();

// Import Student model
const Student = require('../models/Student');

// ============================================
// GET /api/students
// Get all students
// ============================================
router.get('/', async (req, res) => {
  try {
    // Fetch all students from database, sorted by creation date (newest first)
    const students = await Student.find().sort({ createdAt: -1 });

    // Send successful response
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    // Send error response
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ============================================
// GET /api/students/:id
// Get a single student by ID
// ============================================
router.get('/:id', async (req, res) => {
  try {
    // Find student by ID
    const student = await Student.findById(req.params.id);

    // Check if student exists
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    // Send successful response
    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    // Handle invalid ID format
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// ============================================
// POST /api/students
// Create a new student
// ============================================
router.post('/', async (req, res) => {
  try {
    // Extract data from request body
    const { name, email, age } = req.body;

    // Validation: Check if all required fields are provided
    if (!name || !email || !age) {
      return res.status(400).json({
        success: false,
        error: 'Please provide name, email, and age'
      });
    }

    // Create new student object
    const student = new Student({
      name,
      email,
      age
    });

    // Save student to database
    await student.save();

    // Send successful response with created student
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student
    });
  } catch (error) {
    // Handle duplicate email or validation errors
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// ============================================
// PUT /api/students/:id
// Update an existing student
// ============================================
router.put('/:id', async (req, res) => {
  try {
    // Extract data from request body
    const { name, email, age } = req.body;

    // Find and update student
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, age },
      {
        new: true, // Return the updated document
        runValidators: true // Run schema validators
      }
    );

    // Check if student exists
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    // Send successful response
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student
    });
  } catch (error) {
    // Handle validation or other errors
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// ============================================
// DELETE /api/students/:id
// Delete a student
// ============================================
router.delete('/:id', async (req, res) => {
  try {
    // Find and delete student
    const student = await Student.findByIdAndDelete(req.params.id);

    // Check if student exists
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    // Send successful response
    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: student
    });
  } catch (error) {
    // Handle errors
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Export router
module.exports = router;
