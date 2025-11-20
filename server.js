const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// In-memory student array
let students = [
  { id: 1, name: "Amit", marks: 85 },
  { id: 2, name: "Priya", marks: 92 },
  { id: 3, name: "Rohan", marks: 78 }
];

let nextId = 4; // For generating the next student ID

// 1. GET /students → Return all students
app.get('/students', (req, res) => {
  try {
    res.json({
      success: true,
      data: students,
      count: students.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
});

// 2. POST /students → Add a new student
app.post('/students', (req, res) => {
  try {
    const { name, marks } = req.body;

    // Validation
    if (!name || !marks) {
      return res.status(400).json({
        success: false,
        message: "Name and marks are required"
      });
    }

    if (typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Name must be a non-empty string"
      });
    }

    if (typeof marks !== 'number' || marks < 0 || marks > 100) {
      return res.status(400).json({
        success: false,
        message: "Marks must be a number between 0 and 100"
      });
    }

    // Create new student
    const newStudent = {
      id: nextId++,
      name: name.trim(),
      marks: marks
    };

    students.push(newStudent);

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: newStudent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
});

// 3. GET /students/:id → Return student by ID
app.get('/students/:id', (req, res) => {
  try {
    const studentId = parseInt(req.params.id);

    if (isNaN(studentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID"
      });
    }

    const student = students.find(s => s.id === studentId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
});

// Optional: Root route for basic info
app.get('/', (req, res) => {
  res.json({
    message: "Student Record Manager API",
    version: "1.0",
    endpoints: {
      "GET /students": "Get all students",
      "POST /students": "Add a new student",
      "GET /students/:id": "Get student by ID"
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Student Record Manager server running on http://localhost:${PORT}`);
  console.log(`📚 Currently managing ${students.length} students`);
});

module.exports = app; // For testing purposes