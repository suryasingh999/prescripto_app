import mongoose from "mongoose";


const connectDB=async()=>{
    mongoose.connection.on('connected',()=>{  //put it above mongoose.connect becz it will only run just after even emits. but if it is placed below mongoose.connect then event will occur / emit before this eventemmitter get set. Because mongoose.connection is an EventEmitter, the listener must be attached before the event gets emitted — otherwise you’ll miss it.    //This is EventEmitter syntax (from Node.js).    mongoose.connection is an EventEmitter object, meaning it can emit and listen to events.  here= .on(eventName, callback) : It listens for a specific event and runs the callback when that event happens.   here = "connected" is the event name.  Mongoose emits a "connected" event when the database connection is successfully opened.  so at the end its like - "When the connection emits a connected event, run this function (()=>{ console.log("DB connected") })."
        console.log("Database connected");
    })
    await mongoose.connect(`${process.env.MONGODB_URL}/prescripto`);

}

export default connectDB;