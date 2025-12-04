// import mongoose
const mongoose = require("mongoose")

connectionString= process.env.DATABASE

mongoose.connect(connectionString).then(()=>{
    console.log("mongoDb connected successfully");
    
}).catch((err)=>{
    console.log(`mongodb connection failed due to :${err}`);
    
})