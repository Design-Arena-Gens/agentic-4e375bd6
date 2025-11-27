import mongoose from "mongoose";

const ListingSchema = new mongoose.Schema({
  seller: {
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
  price: {
    type: Number,
    required: true,
  },
  level: {
    type: Number,
    required: true,
  },
  rank: {
    type: String,
    required: true,
    enum: ["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Heroic"],
  },
  region: {
    type: String,
    required: true,
  },
  accountType: {
    type: String,
    required: true,
    enum: ["Guest", "Facebook", "Google"],
  },
  skins: {
    gunSkins: { type: Number, default: 0 },
    evoGuns: { type: Number, default: 0 },
    bundles: { type: Number, default: 0 },
  },
  elitePassHistory: {
    type: Number,
    default: 0,
  },
  badges: {
    type: Number,
    default: 0,
  },
  images: [{
    type: String,
    required: true,
  }],
  status: {
    type: String,
    enum: ["active", "sold", "pending", "removed"],
    default: "active",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  views: {
    type: Number,
    default: 0,
  },
});

export default mongoose.models.Listing || mongoose.model("Listing", ListingSchema);
