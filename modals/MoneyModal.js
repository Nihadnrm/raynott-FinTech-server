const mongoose = require('mongoose');

const MoneySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true
  },
  amount: {
    type: Number,
    default: 0
  },

  // ADD THIS
  transactions: [
    {
      type: {
        type: String,
        enum: ["credit", "debit"],
      },
      amount: Number,
      date: {
        type: Date,
        default: Date.now
      },
      description: String
    }
  ]
});

module.exports = mongoose.model("moneys", MoneySchema);
