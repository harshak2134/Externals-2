// Import mongoose for database modeling
const mongoose = require('mongoose');

// Define the Student schema
const studentSchema = new mongoose.Schema(
  {
    // Student name (required)
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      minlength: 2
    },
    
    // Student email (required, unique)
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email'
      ]
    },
    
    // Student age (required)
    age: {
      type: Number,
      required: [true, 'Please provide an age'],
      min: [1, 'Age must be at least 1'],
      max: [150, 'Age must be less than 150']
    },
    
    // Timestamp for when student was created
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true } // Adds updatedAt field automatically
);

// Create and export the Student model
module.exports = mongoose.model('Student', studentSchema);
