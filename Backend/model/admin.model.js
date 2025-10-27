import { Password } from "@mui/icons-material";
import mongoose from "mongoose";

const admin = mongoose.Schema({
    email:{type:String , required:true},
    password:{type:String , required:true}
})

const adminModel = mongoose.model("adminModel" , admin);

export default adminModel