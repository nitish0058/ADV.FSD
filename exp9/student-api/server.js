
const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/Student');

const app = express();


app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/StudentDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));


app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: 'Student added successfully',
            student
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            student
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


app.listen(3000, () => {
    console.log('Server running on port 3000');
});
