import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Listing from "@/models/Listing";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    const listing = await Listing.findById(params.id).populate("seller", "name email");
    if (!listing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    }

    // Increment views
    listing.views += 1;
    await listing.save();

    return NextResponse.json({ listing });
  } catch (error) {
    console.error("Get listing error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
