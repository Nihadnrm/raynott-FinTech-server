const monngoose=require("mongoose")



const ContactScheme=new monngoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    }

})

const Contacts=monngoose.model("Contacts",ContactScheme)

module.exports=Contacts