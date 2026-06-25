import express from 'express'

const app = express()

// Middle ware starts here
app.use(function(req,res,next){
    console.log("Hello from middleware");
    next();
})



app.use(function(req,res,next){
    console.log("Hello from middleware 2");
    next();
}) 


app.use(function(req, res, next){
  console.log("Hello from middleware 3");
  next();
  
})

// Middle ware Ends here



app.get('/', (req, res) => {
  res.send('He is a good guy ')
})

app.get('/profile', (req, res) => {
  res.send('Hello from profile ')
})

app.get('/Hasnat', (req, res) =>{
  res.send("Hellow from Hansat Majeed")
})

app.listen(3000);