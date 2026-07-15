import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page");
    
    if (!page) {
        return NextResponse.json({ error: "Missing page parameter" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const cmsCollection = db.collection("cms");

    const content = await cmsCollection.findOne({ type: "page", page });

    return NextResponse.json({ content: content || {} });
  } catch (error) {
    console.error("Error fetching CMS content:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
    try {
      const body = await req.json();
      const { page, data } = body;
      
      if (!page || !data) {
          return NextResponse.json({ error: "Missing page or data" }, { status: 400 });
      }
  
      const client = await clientPromise;
      const db = client.db();
      const cmsCollection = db.collection("cms");
  
      await cmsCollection.updateOne(
        { type: "page", page },
        { $set: { type: "page", page, ...data, updatedAt: new Date() } },
        { upsert: true }
      );
  
      return NextResponse.json({ success: true });
    } catch (error) {
      console.error("Error updating CMS content:", error);
      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  }
