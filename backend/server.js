import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config();

import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';

import adminRouter from './routes/adminRoute.js';
import doctorRouter from './routes/doctorRoute.js';
import userRouter from './routes/userRoute.js';

//app config
const app=express();
const port=4000 || process.env.PORT;
connectDB().then(()=>{           //.then and catch r of no use use here since we r using emmiter ..but for practise i have wrote them here
    console.log("ho gya connect");
}).catch((error)=>{
    console.log(error);
})
connectCloudinary()

//middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use(cors())

//api endpoints
//below for testing-
app.get('/',async (req,res)=>{
    res.send("bhai yrr api kaam kr rhi h , shayad kuch aur hee error ho ek baar theek se check kr");
});
app.use("/api/admin", adminRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/user", userRouter);



app.listen(port,()=>{
    console.log("Server started",port);
});