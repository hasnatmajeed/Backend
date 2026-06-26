// const mongoose = require('mongoose')

// mongoose.connect("mongodb://127.0.0.1:27017/testingendgame2")


// const userSchema = mongoose.Schema({
//   usernmae:String,
//   nickname:String,
//   description:String,

//   categories: {
//     type: Array,
//     default : []
//   },
//   datecreated:{
//     type:Date,
//     default:Date.now()
//   }
// })

// module.exports = mongoose.model("user", userSchema)




const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/testingendgame2");

const userSchema = mongoose.Schema({
  username: String,
  secret: String
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("user", userSchema);