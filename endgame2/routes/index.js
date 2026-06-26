var express = require('express');
var router = express.Router();
const userModel = require('./users');
const { all } = require('../app');
const passport = require('passport')
const localStrategy = require('passport-local')

passport.use(new localStrategy(userModel.authenticate()));

/* GET home page. */
 router.get('/', function(req, res, next) {
   res.render('index')
});

// router.get('/failed', function(req, res){
//   req.flash("age", 12);
//   req.flash("name", "Hasnat");
//   res.send("ban gya");
// })

// router.get('/checkkaro', function(req,res){
//   console.log(req.flash('age'), req.flash('name'));
//   res.send('check the backend terminal')
  
// })


// router.get('/create',async function(req, res){
//  const userdata = await userModel.create({
//   usernmae:"Hasnattttt",
//   nickname:"Haziiiiii",
//   description:"I am a Boy of 22 ",
//   categories : ['Coding', 'Science']
//   });
//   res.send(userdata)
// })



// router.get('/find',async function(req,res){
//  var regex =  new RegExp('^hasnat$', 'i');
//  const user = await userModel.find({usernmae: regex})
//   res.send(user)
// })


//On the bases of categories
// router.get('/find',async function(req,res){
//  const user = await userModel.find({categories: {$all :[ "coding", "hardworking"]}})
//   res.send(user)
// })


// On the bases of Date
// router.get('/find',async function(req,res){
//   // date1 = new Date('YY-MM-DD')
//  var date1 = new Date('2026-06-26')
//   var date2 = new Date('2026-06-27')


//  const user = await userModel.find({datecreated: {$gte: date1, $lte:date2}})
//   res.send(user)
// })



// on the bases of category existance
// router.get('/find',async function(req,res){

//  const user = await userModel.find({categories: {$exists : true}})
//   res.send(user);
// })

// on the bases of range

// router.get('/find',async function(req,res){

//  const user = await userModel.find({
//   $expr: {
//     $and: [
//       {$gte:[{$strLenCP : "$nickname"},0]},
//       {$lte:[{$strLenCP:"$nickname"},5]}
//     ]
//   }
//  })
//   res.send(user);
// })







// Authentication


//Profile route

router.get('/profile',isLoggedIn, function(req, res){
  res.send("Welcome to Profile")
})

router.post('/register', function(req, res){
  var userdata = new userModel({
    username : String,
    secret : String,
  })
})

router.post('/login', passport.authenticate("local",{
  successRedirect : "/profile",
  failureRedirect: "/",

}), function(req, res){})


router.post('/logout', function(req, res, next){
  req.logout(function(err){
    if (err) return next (err);
    res.redirect('/');
  })
})


function isLoggedIn(req, res, next){
  if(req.isAuthenticated()){
    return next();
  }
  res.redirect('/')
}





userModel.register(userdata, req.body.password)
.then(function(registeruser){
  passport.authenticate("local")(req, res, function(){
    res.redirect('/profile')
  })
})


module.exports = router;
