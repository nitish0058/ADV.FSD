
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1, max: 100 },
    branch: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);
const Student = mongoose.model('Student', studentSchema);

function handleError(res, error) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: error.message });
  }
  if (error.code === 11000) {
    return res.status(400).json({ message: 'rollNo already exists' });
  }
  console.error(error);
  res.status(500).json({ message: 'Server error' });
}

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/students', async (req, res) => {
  try {
    res.json(await Student.find());
  } catch (error) {
    handleError(res, error);
  }
});

app.post('/api/students', async (req, res) => {
  try {
    res.status(201).json(await Student.create(req.body ?? {}));
  } catch (error) {
    handleError(res, error);
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (error) {
    handleError(res, error);
  }
});

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}