const mongoose=require("mongoose");

const roomSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    members:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'user'
        }
    ],
    createdBy:
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"user"
        }
    ,
    lastMessage:{
        type:String
    }

},{timestamps:true})

const roomModel=mongoose.model("room",roomSchema);

module.exports=roomModel