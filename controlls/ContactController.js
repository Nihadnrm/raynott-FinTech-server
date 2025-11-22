const Contacts=require("../modals/contactModal")


exports.addContact=async(req,res)=>{
    try{
    const userId=req.payload
    const{name,email,message}=req.body
    const newcontact=new Contacts({userId,name,email,message})
    await newcontact.save()
    res.status(200).json("contact added")

    }catch(err){
        console.log(err);
        res.status(400).json(err)
    }

   

}