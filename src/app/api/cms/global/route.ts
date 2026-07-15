import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    const cmsCollection = db.collection("cms");

    const settings = await cmsCollection.findOne({ type: "global_settings" });

    return NextResponse.json({ settings: settings || {} });
  } catch (error) {
    console.error("Error fetching global settings:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
    try {
      const data = await req.json();
      
      const client = await clientPromise;
      const db = client.db();
      const cmsCollection = db.collection("cms");
  
      await cmsCollection.updateOne(
        { type: "global_settings" },
        { $set: { type: "global_settings", ...data, updatedAt: new Date() } },
        { upsert: true }
      );
  
      return NextResponse.json({ success: true });
    } catch (error) {
      console.error("Error updating global settings:", error);
      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
