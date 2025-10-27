
import mongooes from "mongoose"

const client = mongooes.Schema({
    name:{type:String , required:true},
    email:{type:String , required:true},
    subject:{type:String , default:null},
    message:{type:String , default:null},
})

const clientModel = mongooes.model("ClientModel" , client);
export default clientModel;