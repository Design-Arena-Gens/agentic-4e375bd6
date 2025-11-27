import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Listing from "@/models/Listing";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get("limit") || "20");
    const page = parseInt(searchParams.get("page") || "1");
    const rank = searchParams.get("rank");
    const minLevel = searchParams.get("minLevel");
    const maxLevel = searchParams.get("maxLevel");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const region = searchParams.get("region");
    const accountType = searchParams.get("accountType");
    const sort = searchParams.get("sort") || "newest";

    const query: any = { status: "active" };

    if (rank) query.rank = rank;
    if (minLevel) query.level = { ...query.level, $gte: parseInt(minLevel) };
    if (maxLevel) query.level = { ...query.level, $lte: parseInt(maxLevel) };
    if (minPrice) query.price = { ...query.price, $gte: parseInt(minPrice) };
    if (maxPrice) query.price = { ...query.price, $lte: parseInt(maxPrice) };
    if (region) query.region = region;
    if (accountType) query.accountType = accountType;

    let sortQuery: any = { createdAt: -1 };
    if (sort === "oldest") sortQuery = { createdAt: 1 };
    else if (sort === "price_low") sortQuery = { price: 1 };
    else if (sort === "price_high") sortQuery = { price: -1 };

    const listings = await Listing.find(query)
      .populate("seller", "name email")
      .sort(sortQuery)
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Listing.countDocuments(query);

    return NextResponse.json({
      listings,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get listings error:", error);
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
    const {
      title,
      description,
      price,
      level,
      rank,
      region,
      accountType,
      skins,
      elitePassHistory,
      badges,
      images,
    } = data;

    if (!title || !description || !price || !level || !rank || !region || !accountType || !images || images.length === 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const listing = await Listing.create({
      seller: userId,
      title,
      description,
      price,
      level,
      rank,
      region,
      accountType,
      skins,
      elitePassHistory,
      badges,
      images,
    });

    return NextResponse.json({ listing }, { status: 201 });
  } catch (error) {
    console.error("Create listing error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
