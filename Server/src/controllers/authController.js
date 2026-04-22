const userModel = require("../models/User.model")


async function registerUser(req,res){
    const {username,email,password}=req.body;
    try{
        const userAlreadyExisting=await userModel.findOne({email:email});
        if(userAlreadyExisting){
            return res.status(409).json({
                message:"email alrady exisiting"
            })
        }
        const user=await userModel.create({
            username:username,
            email:email,
            password:password

        })
        return res.status(201).json({
            message:"successfully registered",
            user:user
            
        })

    }catch(err){
        res.status(500).json({
            message:"register issue",
            error:err.message
        })
    }

}

async function loginUser(req,res){

    const{email,password}=req.body;
    try{
        if(!email || !password){
            return res.status(409).json({
                message:"password and email are required"
            })
        }
        const user=await userModel.findOne({email})
        if(!user){
            return res.status(409).json({
                message:"user doesnt exist please register"
            })
        }

       
        if(password!==user.password){
            return res.status(401).json({
                message:"incorrect password"
            })
        }
        return res.status(200).json({
            message:"logged in succesfully",
            user:user
        })
        
    }
    catch(err){
        return res.status(500).json({
             message:"issue with logging in ",
             error:err.message

        })
       
    }

}
module.exports={registerUser,loginUser}