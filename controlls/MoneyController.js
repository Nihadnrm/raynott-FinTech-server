const Moneys = require("../modals/MoneyModal");

// ADD MONEY (Increment Wallet Balance)

exports.addMoney = async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.payload;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    // Find wallet
    let wallet = await Moneys.findOne({ userId });

    // If wallet does not exist → create one
    if (!wallet) {
      wallet = new Moneys({
        userId,
        amount: Number(amount),
        transactions: [
          {
            type: "credit",
            amount: Number(amount),
            description: "First wallet load"
          }
        ]
      });

      await wallet.save();

      return res.status(200).json({
        message: "Wallet created & money added",
        wallet
      });
    }

    // Wallet exists → increment balance
    wallet.amount += Number(amount);

    // Create new transaction entry
    wallet.transactions.push({
      type: "credit",
      amount: Number(amount),
      description: "Money added to wallet"
    });

    await wallet.save();

    res.status(200).json({
      message: "Money added successfully",
      wallet
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error });
  }
};


exports.getmoney=async(req,res)=>{
     try{
          const userId=req.payload
    const wallet=await Moneys.findOne({userId})
    res.status(200).json(wallet)
     }catch(err){
          console.log(err);
          res.status(400).json(err)

     }

}

exports.getTransactions = async (req, res) => {
  try {
    const userId = req.payload;

    const wallet = await Moneys.findOne({ userId });

    if (!wallet) {
      return res.status(200).json([]);
    }

    res.status(200).json(wallet.transactions.reverse()); // newest first

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// RETRIEVE MONEY (Withdraw Money)
exports.retrieveMoney = async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.payload;

    // Validate amount
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    // Find wallet
    const wallet = await Moneys.findOne({ userId });

    if (!wallet) {
      return res.status(404).json({ message: "Wallet not found" });
    }

    // Check balance
    if (wallet.amount < Number(amount)) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // Deduct amount
    wallet.amount -= Number(amount);

    // Create transaction entry
    wallet.transactions.push({
      type: "debit",
      amount: Number(amount),
      description: "Money withdrawn from wallet",
      date: new Date()
    });

    await wallet.save();

    res.status(200).json({
      message: "Money withdrawn successfully",
      wallet
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};


