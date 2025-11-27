import mongoose from "mongoose";

const BuyRequestSchema = new mongoose.Schema({
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  budget: {
    min: { type: Number, required: true },
    max: { type: Number, required: true },
  },
  requirements: {
    minLevel: Number,
    rank: String,
    region: String,
    accountType: String,
    minGunSkins: Number,
    minEvoGuns: Number,
    minBundles: Number,
  },
  status: {
    type: String,
    enum: ["active", "closed", "fulfilled"],
    default: "active",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  responses: [{
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    message: String,
    listing: { type: mongoose.Schema.Types.ObjectId, ref: "Listing" },
    createdAt: { type: Date, default: Date.now },
  }],
});

export default mongoose.models.BuyRequest || mongoose.model("BuyRequest", BuyRequestSchema);
