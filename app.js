import express from "express"
import  dotenv  from "dotenv"
dotenv.config()
const app = express()
const port =  process.env.PORT || 3000;
app.use(express.json())


app.listen(port, ()=>{
  console.log(`Server is running on port ${port}`);
})

app.use((req,res,next)=>{
  console.log(`${req.method} ${req.url} ${new Date()}`);
  next()
})

app.get('/', (req,res)=>{
  res.json({message:`My Week 2 API!`})
})
app.get('/user/:id', (req,res)=>{
  const {id} = req.params
  res.json({message:`User ${id} profile`})
})
app.post('/user',(req,res)=>{
  const {name,email} = req.body
  if(!name || !email){
    return res.status(400).json({message:"Missing value"})
  }
  res.send(`Hello, ${name}`)
})

