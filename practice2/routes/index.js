var express = require('express');
var router = express.Router();
const usermodel = require("./users")

/* GET home page. */
// router.get('/', function(req, res, next) {
//   res.render('index', { title: 'Express' });
// });



// Session

// router.get('/one', function(req, res, next){
//   req.session.banned = true;
//   // res.render("index");
//   res.send("You are banned");
//   console.log("you are banned");
  
// })

// router.get('/check', function(req, res){
//   console.log(req.session);
//   res.send("check the console")
  
// })


// router.get('/checkban', function(req,res){
//   if (req.session.banned ===true){
//     res.send("You are banned dude" )
//   }else{
//     res.send("Not banned")
//   }
// })




//New Session
router.get('/kidnap', function(req, res){
  req.session.kidnap = "yes kidnappped";
  // res.render("index");
  res.send("You are kidnapped")
})


router.get('/checkkidnap', function(req, res){
    console.log(req.session);
  if(req.session.kidnap=="yes kidnappped"){
    res.send("Yes you are really kidnapped")
  }else{
    res.send("No you are not kidnapped")
  }
})

router.get('/kidnapremove', function(req, res){
  req.session.destroy(function(err){
    if(err) throw err;
    console.log("Session destroyed");
    res.send("kidnap removed")
  })
})

// Destroy session

router.get('/banremove', function(req, res){
  req.session.destroy(function(err){
    if(err) throw err;
    res.send("ban removed")
  })
})



//Cookies

router.get('/', function(req,res){
  res.cookie('age',22);
  // res.send("index");
  res.send('Cookie set')
  console.log("cookie set");
  
})


// Read cookies

router.get('/read', function(req, res){
  console.log(req.cookies.age);
  res.send("check console")
})


//Delete cookie

router.get('/delete', function(req, res){
  res.clearCookie("age");
  res.send("clear cookie")
})


// MongoDB 

// router.get('/hasnat', async function(req, res, next) {
//  const userData= await usermodel.create({
//     name:"Hasnat",
//     age:22,
//   })
//   res.send(userData)
// });


// router.get('/ali', async function(req, res, next) {
//  const userData= await usermodel.create({
//     name:"Ali",
//     age:25,
//   })
//   res.send(userData)
// });


// router.get('/all', async function(req, res){
//   const allUsers = await usermodel.find({age:25});
//   console.log(allUsers);
  
//   res.send(allUsers);
// })


// router.get("/delete", async function(req, res){
//   const deleteUser = await usermodel.findOneAndDelete({
//     name : "Hasnat"
//   });
//   res.send(deleteUser);
// })

module.exports = router;




