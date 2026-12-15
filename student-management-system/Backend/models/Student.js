const mongoose = require("mongoose")

const StudentSchema = new mongoose.Schema({
    // Student Name
    name: {
        type: String,
        required: true,
        trim: true
    },

    // Student Email
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // Student Mobile Number
    mobile: {
        type: String,
        required: true,
        trim: true
    },

    // Student Course
    course: {
        type: String,
        required: true
    },

    // Course Fees
    fees: {
        type: Number,
        default: 0
    },

    // Student Address
    address: {
        type: String,
        default: ""
    },
    // Student Status
    status: {
        type: Boolean,
        default: true
    }

},{
    timestamps : true

})

//Model

const Student = mongoose.model("Student",StudentSchema)

module.exports = Student ;