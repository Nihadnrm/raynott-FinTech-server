const users=require("../modals/userModal")
const jwt=require("jsonwebtoken")

exports.register=async(req,res)=>{
    try{
        const{username,email,password}=req.body
    const existing=await users.findOne({email})
    if(existing){
        res.status(400).json("user already exists")
    }
    else{
        const newUser=new users({username,email,password})
        await newUser.save()
        res.status(200).json("user registered")
    
    }
      }catch(err){
        console.log(err);
        res.status(400).json(err)
    }
    
}

exports.login=async(req,res)=>{
    try{
   const{email,password}=req.body
     const existing=await users.findOne({email,password})
     if(existing){
         const token=jwt.sign({userId:existing._id},process.env.SECRETKEY)
        res.status(200).json({token,_id:existing._id,username:existing.username,email:existing.email})
     }

    }catch(err){
        console.log(err);
        res.status(400).json(err)
    }
    
}
