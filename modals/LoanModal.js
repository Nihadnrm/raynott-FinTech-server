const mongoose=require("mongoose")



const LoanSchema=new mongoose.Schema({
    Loantype:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
  duration:{
    type:Number,
    required:true
  },

})

const Loans=mongoose.model("Loans",LoanSchema)

module.exports=Loans