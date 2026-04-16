// import express from "express";
// import dotenv from "dotenv";
// import SignUp, { Login } from "./middleware/controllers/authController/authController.js"
// dotenv.config();
// import { dbConnect } from "./config/db.js";
// import { LoginValidator, SignUpValidator } from "./middleware/controllers/authController/validator.js";

// const app = express();
// app.use(express.json());
// dbConnect();
// const port = 3000;
// app.post("/signup", SignUpValidator, SignUp)
// app.post("/Login", LoginValidator, Login)
// app.listen(port, () => {
//   console.log(`the server  is running in localhost:${port}`);
// });


import express from "express"
const app = express()
const port = 3000
app.use(express.json())


app.listen(port, ()=>{
  console.log(`Server is running on port ${port}`);
})

// app.use((req,res,next)=>{
//   console.log(`${req.method} ${req.url} ${new Date()}`);
//   next()
// })

app.get('/home', (req,res)=>{
  const {id} = req.query
  console.log(`${id}`);
  res.json({message:`hello from express ${id}`})
})
app.post('/post',(req,res)=>{
  const {name,age,university,hubby, email} = req.body
  console.log(`${name},${age},${university},${hubby},${email}`);
  res.json({message:"Post request received successfully"})
})

