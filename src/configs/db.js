import mongoose from "mongoose";

const dbConnect=async()=>{
    try {
      
        
      await mongoose.connect(process.env.MONGO_URL);
      console.log("Db connected");
      

     
    }
     catch(error){
        console.log("Error occured in connecting db",error);     
    }
}

export default dbConnect;