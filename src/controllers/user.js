import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import { hashPassword, isMatched, tokenGenrater } from "../utils/index.js";


export const SignUp=async(req,res)=>{
    try {
        const{name,email,password}=req.body;
        if(!email || !name || !password){
           return res.status(400).json({
                status:'error',
                message:"All field required!!"
            });
        }
        const userExist= await User.findOne({ email });
        if(userExist){
            return  res.status(400).json({
                status:'error',
                message:"Duplicate user not allowed"
            });
        }
        const hp=await hashPassword(password);
        
    const user=new User({
        name,
        email,
        password:hp
    });

    const result= await user.save();
    const payload={
        id:result._id,
        email:result.email
    };

    const token =tokenGenrater(payload);

    return  res.status(201).json({
          status:"Success",
          message:"User Created Successfully",
          token,
          user:{
            id:result._id,
        email:result.email,
        role:result.roler
            
          }
        
        })
        
        
    } catch (error) {
         console.error("Signup Error:", error);
  return res.status(500).json({
    status: "error",
    message: "Server error"
  });
    }
    
    
}

export const SignIn=async(req,res)=>{
    try {
        const{email,password}=req.body;
        if(!email || !password){
                       return res.status(400).json({
                status:'error',
                message:"All field required!!"
            });
        }

        const userExist=await User.findOne({email});
        if(!userExist){
            return res.status(200).json({
                message:"User not found"
            });
        };
        
          const payload={
        id:userExist._id,
        email:userExist.email
    };

        const token =tokenGenrater(payload);

    return  res.status(201).json({
          status:"Success",
          message:"User login Successfully",
          token,
         user:{
             id:userExist._id,
        email:userExist.email,
        role:userExist.role
         }
        
        })
        

        const im= await isMatched(password,userExist.password);
        if(im===false){
            return res.status(200).json({
                status:"Success",
                message:"Password Invalid"
            })
        }

 
        
        

    } catch (error) {
           console.error("Signup Error:", error);
  return res.status(500).json({
    status: "error",
    message: "Server error"
  });
    }
}