const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    userName:{
        type:String,
        required:true,
    },
    businessName: { 
        type: String, 
        default: "" 
    },
    businessEmail:{
        type: String,
        default: "" 
    },
    logoUrl: { 
        type:String, 
        default: "" 
    },
    logoPublicId:{ 
        type: String, 
        default: "" 
    },
    address: {
        type: String,
        default: ""
    },
    resetToken: {
        type: String,
        default: null
    },
    resetTokenExpiry: {
        type: Date,
        default: null
    },
    otpCode: {
        type: String,
        default: null
    },
    otpExpiry: {
        type: Date,
        default: null
    },
    isVerified: {
        type: Boolean,
        default: false
    },
},{timestamps:true})

const User = mongoose.model("user", userSchema);
module.exports = User;