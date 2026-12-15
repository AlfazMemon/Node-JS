const express = require("express")
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const Student = require("./models/Student");

dotenv.config();

const app = express()

app.use(express.json())

let students = [
    {
        id: 1,
        name: "Amit",
        course: "Node.js"
    },
    {
        id: 2,
        name: "Riya",
        course: "React.js"
    }
];

app.get("/", (req, res) => {
    res.send("Student Managment System Backend Running")
})

app.get("/about", (req, res) => {
    res.send("Welcome to Student Management System")
})

//Get All Student

// app.get("/api/students", (req, res) => {
//     res.status(200).json({
//         message: "Student fetched Successfully",
//         data: students
//     })
// })

//Single Student

app.get("/api/students/:id", (req, res) => {

    const id = Number(req.params.id)

    const student = students.find((s) => s.id === id)

    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        })
    }

    res.status(200).json({
        message: "Student Found Successfully",
        data: student
    })
})

// app.post("/api/students", (req, res) => {
//     const { name, course } = req.body

//     if (!name || !course) {
//         return res.status(400).json({
//             message: "Name and Course are required"
//         })
//     }

//     const newStudent = {
//         id: students.length > 0
//             ? Math.max(...students.map(s => s.id)) + 1
//             : 1,
//         name: name,
//         course: course
//     }

//     students.push(newStudent)

//     res.status(201).json({
//         message: "Student Added Successfully",
//         data: newStudent
//     })
// })

//Update

app.put("/api/students/:id", (req, res) => {

    const id = Number(req.params.id)

    const student = students.find((s) => s.id === id)

    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        })
    }

    const { name, course } = req.body

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and Course are required"
        })
    }

    student.name = name
    student.course = course

    res.status(200).json({
        message: "Student Updated Successfully",
        data: student
    })
})

//Delete

app.delete("/api/students/:id", (req, res) => {
    const id = Number(req.params.id)

    const studentIndex = students.findIndex((s) => s.id === id)

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student Not Found"
        })
    }

    const deleteStudent = students.splice(studentIndex, 1)

    res.status(200).json({
        message: "Student deleted Successfully",
        data: deleteStudent[0]
    })
})


const mongoose = require("mongoose");

app.get("/test-db", async (req, res) => {

    try {

        const result = await mongoose.connection.db
            .collection("test")
            .insertOne({
                message: "My first MongoDB record",
                createdAt: new Date()
            });

        res.json({
            message: "Dat a inserted successfully",
            insertedId: result.insertedId
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});

//Add Student

app.post("/api/students",async (req,res)=>{
    try{
        const{
            name,
            email,
            mobile,
            course,
            fees,
            address,
        } = req.body

        const newStudent = new Student({
            name,
            email,
            mobile,
            course,
            fees,
            address
        })

        //Save Student

        const SavedStudent =await newStudent.save()

        //response

        res.status(201).json({
            message : "Student Added Successfully",
            data : SavedStudent
        })
    }



    catch(error){
        res.status(404).json({
            message : "Student insertion Failed",
            error : error.message
        })
    }
})

// Get All student

app.get("/api/students",async (req,res)=>{

    try{

        const students = await Student.find()

        res.status(200).json({
            success : true,
            total : students.length,
            data : students
        })
    }
    catch(error){
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
})

// Get Single 

app.get("/api/students",async (req,res)=>{
    try{
        const id = req.params.id
        const student = await students.findById(id)

        if(!student){
            return res.status(404).json({
                success : false,
                message :"Student not found"
            })
        }

        res.status(200).json({
            success : true,
            data : student
        })
    }
    catch(error){

    }
})

//Start Server

const StartSever = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {

        console.log(`Server is running on PORT ${PORT}`)

    })

}

StartSever()