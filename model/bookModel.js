const mongoose= require("mongoose")

const bookShema =new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
     author:{
        type:String,
        required:true
    },
     noofpages:{
        type:String,
        required:true
    },
    imageurl:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    dprice:{
        type:Number,
        required:true
    },
    abstract:{
        type:String,
        required:true
    },
    publisher:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    isbn:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    uploadedImg:{
        type:Array,
        required:true
    },
    status:{
        type:String,
          required:true,
          default:"pending"
       
    },
    userMail:{
        type:String,
        required:true
    },
    brought:{
        type:String,
       
        default:""
    },


})
const books = mongoose.model("books",bookShema)
module.exports=books