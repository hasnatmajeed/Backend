import express from 'express'

const app = express()

app.set("view engine", "ejs")

app.get('/', (req, res) =>{
  res.send("Hiiiii")
})

app.get('/Hasnat', (req, res) =>{
  res.render("index")
})

app.get('/contact', (req, res) =>{
  res.render("contact", {age:12})
})

app.listen(3000);