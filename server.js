import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { admin, employees } from './src/utils/LocalStorage.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let employeeStore = [...employees];
let adminStore = [...admin];

const connectToDatabase = async () => {
  if (!process.env.MONGODB_URI) {
    console.log('MongoDB URI not provided. Running with in-memory data store.');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.warn('MongoDB connection failed, falling back to in-memory store:', error.message);
  }
};

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Employee Management API is running' });
});

app.get('/api/employees', (_req, res) => {
  res.json({ employees: employeeStore });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};

  if (email === 'admin@example.com' && password === '123') {
    return res.json({ role: 'admin', data: adminStore[0] });
  }

  const employee = employeeStore.find((item) => item.email === email && item.password === password);

  if (employee) {
    return res.json({ role: 'employee', data: employee });
  }

  return res.status(401).json({ message: 'Invalid credentials' });
});

app.put('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  const updatedEmployee = employeeStore.find((item) => item.id === id);

  if (!updatedEmployee) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  employeeStore = employeeStore.map((employee) => (employee.id === id ? { ...employee, ...req.body } : employee));
  return res.json({ employee: employeeStore.find((item) => item.id === id) });
});

app.listen(port, async () => {
  await connectToDatabase();
  console.log(`Server running on http://localhost:${port}`);
});
