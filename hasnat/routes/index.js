var express = require('express');
var router = express.Router();
// const usermodel = require("./users")
const usermodel = require("./users")

/* GET home page. */
router.get('/', function(req, res, next) {
  res.send('Hello World');
});


router.get('/ejs', function(req, res, next) {
  res.render('index');
});


router.get('/new', async function(req, res, next) {
  const userData = await usermodel.create({
    username : "Hasnat Majeed",
    // age: 22,
    rollno:41137,
    gmail : "mhasnatmajeed@gmail.com"
  });
  
  res.send({
    message:"Hello",
    data:userData
    
  });
  res.send(userData)
  
});


module.exports = router;
