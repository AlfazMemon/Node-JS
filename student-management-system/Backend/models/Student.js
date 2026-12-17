
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    mobile: {
        type: String,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    fees: {
        type: Number,
        default: 0,
        min: 0
    },

    address: {
        type: String,
        default: ""
    },

    // Student Profile Image Path
    image: {
        type: String,
        default: ""
    },

    status: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
