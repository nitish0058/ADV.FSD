// Student REST API with Express and MongoDB
import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Schema and model (uses the "students" collection)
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

// Bad input gives 400; anything else gives 500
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

app.get('/', (req, res) => res.send('Student API is running'));

app.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body ?? {});
    res.status(201).json(student);
  } catch (error) {
    handleError(res, error);
  }
});

app.get('/students', async (req, res) => {
  try {
    res.json(await Student.find());
  } catch (error) {
    handleError(res, error);
  }
});

app.put('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body ?? {}, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (error) {
    handleError(res, error);
  }
});

app.delete('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (error) {
    handleError(res, error);
  }
});

// Invalid JSON in the request body
app.use((error, req, res, next) => {
  res.status(400).json({ message: 'Invalid JSON' });
});

// Start the server only after the database connects
try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}