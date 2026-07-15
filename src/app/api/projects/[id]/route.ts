import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { GridFSBucket, ObjectId } from "mongodb";
import { Readable } from "stream";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const category = formData.get("category") as string;
    const description = formData.get("description") as string;
    const showInInteractive = formData.get("showInInteractive") === "true";
    const file = formData.get("image") as File | null;

    if (!title) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    
    let updateData: any = { title, category, description, showInInteractive };

    if (file && file.size > 0) {
      const bucket = new GridFSBucket(db, { bucketName: "images" });
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const stream = Readable.from(buffer);

      const uploadStream = bucket.openUploadStream(file.name, {
        metadata: { contentType: file.type },
      });

      const fileId = uploadStream.id;

      await new Promise((resolve, reject) => {
        stream.pipe(uploadStream)
          .on("error", reject)
          .on("finish", resolve);
      });

      updateData.imageId = fileId.toString();
    }

    const projectsCollection = db.collection("projects");
    await projectsCollection.updateOne({ _id: new ObjectId(id) }, { $set: updateData });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const client = await clientPromise;
    const db = client.db();
    const projectsCollection = db.collection("projects");
    
    const project = await projectsCollection.findOne({ _id: new ObjectId(id) });
    if (project && project.imageId) {
        try {
            const bucket = new GridFSBucket(db, { bucketName: "images" });
            await bucket.delete(new ObjectId(project.imageId));
        } catch (e) {
            console.error("Failed to delete image from GridFS:", e);
        }
    }

    await projectsCollection.deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
