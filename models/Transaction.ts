import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema({
  listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Listing",
    required: true,
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending_payment", "payment_received", "escrow_held", "account_transferred", "completed", "disputed", "refunded"],
    default: "pending_payment",
  },
  paymentMethod: {
    type: String,
    enum: ["razorpay", "upi", "paytm", "phonepe"],
  },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  escrowReleaseDate: Date,
  accountDetails: {
    provided: { type: Boolean, default: false },
    email: String,
    password: String,
    confirmationCode: String,
  },
  dispute: {
    raised: { type: Boolean, default: false },
    raisedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    reason: String,
    resolvedBy: String,
    resolution: String,
  },
  timeline: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    note: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  completedAt: Date,
});

export default mongoose.models.Transaction || mongoose.model("Transaction", TransactionSchema);
