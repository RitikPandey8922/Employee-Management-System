import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    taskTitle: { type: String, required: true },
    taskDescription: { type: String, required: true },
    taskDate: { type: String, required: true },
    category: { type: String, required: true },
    active: { type: Boolean, default: false },
    newTask: { type: Boolean, default: false },
    completed: { type: Boolean, default: false },
    failed: { type: Boolean, default: false },
    forwarded: { type: Boolean, default: false },
    forwardedTo: { type: String, default: '' },
    forwardedBy: { type: String, default: '' }
  },
  { _id: false }
);

const employeeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    firstName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    tasks: [taskSchema],
    taskCount: {
      active: { type: Number, default: 0 },
      newTask: { type: Number, default: 0 },
      completed: { type: Number, default: 0 },
      failed: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;
