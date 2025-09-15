import mongoose from 'mongoose'


const doctorSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    speciality:{
        type:String,
        required:true
    },
    degree:{
        type:String,
        required:true
    },
    experience:{
        type:String,
        required:true
    },
    about:{
        type:String,
        required:true
    },
    available:{
        type:Boolean,
        default:true
    },
    fees:{
        type:Number,
        required:true
    },
    address:{
        type:Object,
        required:true
    },
    date:{
        type:Number,
        required:true
    },
    slots_booked:{
        type:Object,
        default:{}   //it contains key-value pair. key is date and pair is a array that constains time slots of that day which r booked
    }
    
},{minimize:false})    //by default minimize is true, it means if a value in schema is remain undefined/value not provided or default is empty then it is not stored in databse . but with minimize:false , these values are stored in databse

const doctorModel=mongoose.models.doctor || mongoose.model('doctor',doctorSchema);   //This line creates a Model named doctorModel based on the doctorSchema, and this model act as a reference which is then exported below.   and 'doctors'(doctor+s) collection will be stored in database
                  //monggose.models keeps the track record of every models creted , if not created then will be created by abouve line
export default doctorModel;