const mongoose=require("mongoose")

mongoose.connect("mongodb://localhost:27017/test")

const userschema=mongoose.Schema({
    
    name:String,
    email:String,
    img:String
})

module.exports=mongoose.model("user",userschema)