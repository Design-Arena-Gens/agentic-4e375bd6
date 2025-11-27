import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Transaction from "@/models/Transaction";
import Listing from "@/models/Listing";
import { getUserFromRequest } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const userId = getUserFromRequest(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { listingId, paymentMethod } = await req.json();

    const listing = await Listing.findById(listingId);
    if (!listing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    }

    if (listing.status !== "active") {
      return NextResponse.json({ error: "Listing is not available" }, { status: 400 });
    }

    if (listing.seller.toString() === userId) {
      return NextResponse.json({ error: "Cannot buy your own listing" }, { status: 400 });
    }

    // Create Razorpay order if keys are configured
    let razorpayOrderId = `order_${Date.now()}`;

    if (process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
      try {
        const Razorpay = require("razorpay");
        const razorpay = new Razorpay({
          key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          key_secret: process.env.RAZORPAY_KEY_SECRET,
        });

        const order = await razorpay.orders.create({
          amount: listing.price * 100,
          currency: "INR",
          receipt: razorpayOrderId,
        });
        razorpayOrderId = order.id;
      } catch (err) {
        console.error("Razorpay error:", err);
      }
    }

    // Create transaction
    const transaction = await Transaction.create({
      listing: listingId,
      buyer: userId,
      seller: listing.seller,
      amount: listing.price,
      paymentMethod,
      razorpayOrderId,
      status: "pending_payment",
      timeline: [{
        status: "pending_payment",
        note: "Transaction initiated",
      }],
    });

    // Mark listing as pending
    listing.status = "pending";
    await listing.save();

    return NextResponse.json({
      transaction,
      orderId: razorpayOrderId,
      amount: listing.price * 100,
      currency: "INR",
    });
  } catch (error) {
    console.error("Create transaction error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
