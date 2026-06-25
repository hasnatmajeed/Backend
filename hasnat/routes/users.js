
const mongoose = require('mongoose')

// database creation

mongoose.connect("mongodb://127.0.0.1:27017/mongoseekho")


// make Schema

const userSchema = mongoose.Schema({
    username:String,
    age:Number,
    rollno:Number,
    gmail:String
})

module.exports = mongoose.model("user",userSchema )