const mongoose = require("mongoose")

//create database

mongoose.connect("mongodb://127.0.0.1:27017/mongoseekho")


const Schema1 = mongoose.Schema({
  name:String,
  age:Number
})


module.exports = mongoose.model("Hasnat", Schema1)