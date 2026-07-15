import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { GridFSBucket } from "mongodb";
import { Readable } from "stream";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const bucket = new GridFSBucket(db, { bucketName: "images" });

    // Convert Web File to Node.js Readable stream
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const stream = Readable.from(buffer);

    // Upload to GridFS
    const uploadStream = bucket.openUploadStream(file.name, {
      metadata: { contentType: file.type },
    });

    const fileId = uploadStream.id;

    await new Promise((resolve, reject) => {
      stream.pipe(uploadStream)
        .on("error", reject)
        .on("finish", resolve);
    });

    return NextResponse.json({ success: true, imageId: fileId.toString() }, { status: 201 });
  } catch (error) {
    console.error("Error uploading file:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
