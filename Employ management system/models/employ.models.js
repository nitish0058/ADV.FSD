import mongoose from "mongoose";
const employSchema = new mongoose.Schema({
    name: {
        type: String,   
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    department: {   
        type: String,
        required: true,
        trim: true
    },
    salary: {
        type: Number,
        required: true,
        min: 0
    },
    dateOfJoining: {
        type: Date,
        required: true
    },
    age:{
        type: Number,
        required: true,
        min: 18
    },
    position: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true });

export default  mongoose.model("Employ", employSchema);

