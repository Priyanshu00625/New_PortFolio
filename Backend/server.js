import express from "express"
import mongoose from "mongoose";
import Clientrouter from "./router/client.route.js"
import cors from "cors";
import dotenv  from "dotenv";
const app = express()

app.use(cors())
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

dotenv.config();
app.use(Clientrouter)

const start = async ()=>{
  const connectDb = await mongoose.connect(process.env.MONGO_URL);
   app.listen(2000, ()=>{
    console.log("App start");
   })
}

start();