import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { GridFSBucket } from "mongodb";
import { Readable } from "stream";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const category = formData.get("category") as string;
    const description = formData.get("description") as string;
    const file = formData.get("image") as File;

    if (!title || !file) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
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

    // Save project metadata to 'projects' collection
    const projectsCollection = db.collection("projects");
    const result = await projectsCollection.insertOne({
      title,
      category,
      description,
      imageId: fileId.toString(),
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true, projectId: result.insertedId, imageId: fileId }, { status: 201 });
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    const projectsCollection = db.collection("projects");

    const projects = await projectsCollection.find({}).sort({ createdAt: -1 }).toArray();

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
