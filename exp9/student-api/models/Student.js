
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    branch: String,
    rollNo: Number
});

module.exports = mongoose.model('Student', studentSchema);
