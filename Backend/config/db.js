const mongoose = require("mongoose")

const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URL)
        console.log("MongoDb connected");
    } catch (error) {
        console.log({msg:"mongodb connection error",error})
        process.exit(1);
    }
}

module.exports = connectDB