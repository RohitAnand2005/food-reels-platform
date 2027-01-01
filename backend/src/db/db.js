// const mongoose = require('mongoose');

// function connectDB(){
//     mongoose.connect(process.env.MONGODB_URI)
//     .then(()=>{
//         console.log("MongoDb connected successfully!");
//     })
//     .catch((err)=>{
//         console.log("MongoDb connection error: ",err)
//     })
// }

// module.exports = connectDB;



const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        throw error;
    }
}

module.exports = connectDB;
