import express from "express";
import dbConnect from "./configs/db.js";
import UserRouter from './routes/user.js'
import categoryRouter from './routes/category.js'
import cloudinary from 'cloudinary'

const app=express();
 const Port=process.env.PORT || 4000;

 //middleware

 dbConnect();

 cloudinary.v2.config({
   cloud_name:process.env.CLOUD_NAME,
   api_key:process.env.API_KEY,
   api_secret:process.env.API_SECRET
 })

 app.use(express.json());
 app.use(express.urlencoded({extended:true}));


//  routes
app.use('/api/user',UserRouter)

app.use('/api',categoryRouter)

 app.get("/health",(req,res)=>{
    res.json({
        message:"Server is healthy"
    })
 })


 app.listen(Port,()=>{
    console.log(`Server started at: http//localhost:${Port}`);
 })