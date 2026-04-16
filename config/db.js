import {Pool} from "pg"
import dotenv from "dotenv"
dotenv.config()
export const pool = new Pool({
    user:process.env.USER,
    host: process.env.HOST,
    database:process.env.DATABASE,
    password:"winifred",
    port:process.env.PORT,   
})
 

async function dbConnect(){
    pool.connect((err,client, release)=>{
        if(err){
            console.log("error connecting to db",err)
        }else{
            console.log("connected to postgresql database")
            release()
        }
    })
}
export {dbConnect}
