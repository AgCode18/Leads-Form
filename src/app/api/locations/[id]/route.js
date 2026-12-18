import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import Location from "@/models/Location";

// PUT: Update location
export async function PUT(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid location ID",
        },
        { status: 400 },
      );
    }

    const body = await request.json();

    const { name, phone, location, latitude, longitude, remark } = body;

    if (!name?.trim() || !phone?.trim() || !location?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, phone and location are required",
        },
        { status: 400 },
      );
    }

    const updatedLocation = await Location.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        phone: phone.trim(),
        location: location.trim(),
        latitude: latitude ?? null,
        longitude: longitude ?? null,
        remark: remark?.trim() || "",
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedLocation) {
      return NextResponse.json(
        {
          success: false,
          message: "Location not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Location updated successfully",
        data: updatedLocation,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("PUT Location Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update location",
      },
      { status: 500 },
    );
  }
}

// DELETE: Delete location
export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid location ID",
        },
        { status: 400 },
      );
    }

    const deletedLocation = await Location.findByIdAndDelete(id);

    if (!deletedLocation) {
      return NextResponse.json(
        {
          success: false,
          message: "Location not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Location deleted successfully",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE Location Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete location",
      },
      { status: 500 },
    );
  }
}
