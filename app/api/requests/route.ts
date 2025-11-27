import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import BuyRequest from "@/models/BuyRequest";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get("limit") || "20");
    const page = parseInt(searchParams.get("page") || "1");
    const status = searchParams.get("status") || "active";

    const query: any = { status };

    const requests = await BuyRequest.find(query)
      .populate("buyer", "name email")
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await BuyRequest.countDocuments(query);

    return NextResponse.json({
      requests,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get requests error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = getUserFromRequest(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const data = await req.json();
    const { title, description, budget, requirements } = data;

    if (!title || !description || !budget || !budget.min || !budget.max) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const request = await BuyRequest.create({
      buyer: userId,
      title,
      description,
      budget,
      requirements,
    });

    return NextResponse.json({ request }, { status: 201 });
  } catch (error) {
    console.error("Create request error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
