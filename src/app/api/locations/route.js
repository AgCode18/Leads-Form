import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Location from "@/models/Location";

// GET: Fetch all locations
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";

    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { phone: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const locations = await Location.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      {
        success: true,
        message: "Locations fetched successfully",
        total: locations.length,
        data: locations,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET Locations Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch locations",
      },
      { status: 500 },
    );
  }
}

// POST: Create new location
export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const { name, phone, location, latitude, longitude, remark } = body;

    if (!name || !phone || !location) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, phone and location are required",
        },
        { status: 400 },
      );
    }

    const newLocation = await Location.create({
      name: name.trim(),
      phone: phone.trim(),
      location: location.trim(),
      latitude: latitude ?? null,
      longitude: longitude ?? null,
      remark: remark?.trim() || "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Location created successfully",
        data: newLocation,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST Location Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create location",
      },
      { status: 500 },
    );
  }
}
