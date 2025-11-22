const Loans=require("../modals/LoanModal")

exports.addLoan=async(req,res)=>{
    try{
         const userId=req.payload
    const{Loantype,amount,duration}=req.body
    const newloan=new Loans({userId,Loantype,amount,duration})
    await newloan.save()
    res.status(200).json("loan added")
    }catch(err){
        console.log(err);
        res.status(400).json(err)
    }
   

    }
