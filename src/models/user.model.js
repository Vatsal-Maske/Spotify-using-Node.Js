const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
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
    role:{
        type:String,
        enum:["user","artist"],//imagin a trafic light it have only 3 coloure not a 4 colour they have fixed colour
        default:"user",
    }
})

const UserModel = mongoose.model("user", userSchema)

module.exports= UserModel