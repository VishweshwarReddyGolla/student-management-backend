import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    minlength: 3
  },
  rollNo: {
    type: Number,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    required: true,
    min: 3,
    max: 100
  },
  course: {
    type: String,
    required: true
  }
}, { timestamps: true });


const Student = mongoose.model("Student", studentSchema);

export default Student;
