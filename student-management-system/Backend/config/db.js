const mongoose = require("mongoose")

//database connection

const connectDB = async ()=>{
    try{
        const conn = await mongoose.connect(
            process.env.MONGO_URI
        )

        console.log(`MongoDB connected : ${conn.connection.host}`)
    }

    catch(error){
        console.log("Database connection Failed :,", error.message)

        process.exit(1)
    }
}

//Export

module.exports = connectDB