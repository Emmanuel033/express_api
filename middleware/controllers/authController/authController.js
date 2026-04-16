import bcrypt from "bcrypt"
import { pool } from "../../../config/db.js";
import { v4 as uuidv4 } from "uuid";
import { validationResult } from "express-validator";


export default async  function SignUp(req,res){
  //console.log(req,'req')
  //const {first_name, last_name,email,password, last_login}= req.body;  
  // if(!String(first_name ==="") || !String(last_name ==="") || !String(email === "") || !String(password ==="")){
  // res.status(400).json({message:"One or more fields are empty"})
  // }
  const {first_name, last_name,email,password}= req.body;  
  const errors = validationResult(req)
  if(!errors.isEmpty()){
    return res.status(400).json({errors: errors.array()})
  }
  const saltRounds = 10
const new_id = uuidv4()
const date = new Date().toUTCString()
  try {
    const hashedPassword = await bcrypt.hash(password, saltRounds);
 const newUser =  await pool.query(`INSERT INTO USERS (id, first_name, last_name, email, password, last_login) VALUES('${new_id}','${first_name}', '${last_name}','${email}',
     '${hashedPassword}','${date}')`)  
  res.status(201).json({message:"User created Successfully"}) //, data: newUser.rows
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"Internal Server Error", error:error.message})
  }
}

export async function Login(req,res) {
  const {email, password} = req.body;
  const errors = validationResult(req)
  if(!errors.isEmpty()){
  return res.status(400).json({errors: errors.array()})
  }

  try {
    const user = await pool.query(`SELECT  FROM USERS WHERE email='${email}'`);
    if(!user) return res.status(404).send("USer Not found")
      const authenticate = await bcrypt.compare(password, user.rows[0]?.password);
    if(!authenticate) return res.status(401).json({message:"User"})
      res.status(200).json({message:"Login sucessful"})
  } catch (error) {
    res.status(500).json({message:"Somethimg went wrong", error:error?.message})
  }
}