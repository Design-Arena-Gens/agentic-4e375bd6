import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import dbConnect from "@/lib/db";
import Transaction from "@/models/Transaction";
import { getUserFromRequest } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const userId = getUserFromRequest(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, transactionId } = await req.json();

    // Verify signature
    const hmac = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "");
    hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`);
    const generatedSignature = hmac.digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    // Update transaction
    const transaction = await Transaction.findById(transactionId);
    if (!transaction) {
      return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
    }

    transaction.razorpayPaymentId = razorpay_payment_id;
    transaction.status = "escrow_held";
    transaction.escrowReleaseDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    transaction.timeline.push({
      status: "payment_received",
      note: "Payment received successfully",
    });
    transaction.timeline.push({
      status: "escrow_held",
      note: "Payment held in escrow. Seller has 7 days to provide account details.",
    });

    await transaction.save();

    return NextResponse.json({ success: true, transaction });
  } catch (error) {
    console.error("Verify payment error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
