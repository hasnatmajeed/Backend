import express from 'express'

const app = express()

// Middle ware starts here
app.use(function(req,res,next){
    console.log("Hello from middleware");
    next();
})

// Middle ware Ends here



app.get('/', (req, res) => {
  res.send('He is a good guy ')
})

app.get('/profile/:username', (req, res) => {
  res.send(`Hello from ${req.params.username}` )
})

app.get('/Hasnat', (req, res) =>{
  res.send("Hellow from Hansat Majeed")
})

app.listen(3000);