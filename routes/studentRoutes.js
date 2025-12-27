import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// ➕ Create student
router.post("/", async (req, res) => {
  try {
    const { name, rollNo, age, course } = req.body;

    // validation
    if (!name || !rollNo || !age || !course) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (age < 3 || age > 100) {
      return res.status(400).json({
        message: "Age must be between 3 and 100"
      });
    }

    const existingStudent = await Student.findOne({ rollNo });
    if (existingStudent) {
      return res.status(409).json({
        message: "Roll number already exists"
      });
    }

    const student = await Student.create(req.body);
    res.status(201).json(student);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// 📄 Get all students
// GET all students + search
router.get("/", async (req, res) => {
  try {
    const search = req.query.search;

    let query = {};

    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { course: { $regex: search, $options: "i" } },
          { rollNo: Number(search) || -1 }
        ]
      };
    }

    const students = await Student.find(query);
    res.json(students);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// 🔍 Get student by ID

router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json(student);

  } catch (error) {
    res.status(400).json({
      message: "Invalid student ID"
    });
  }
});


// ❌ Delete student
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json({ message: "Student deleted successfully" });

  } catch (error) {
    res.status(400).json({
      message: "Invalid student ID"
    });
  }
});

export default router;
