import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { GridFSBucket, ObjectId } from "mongodb";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    if (!ObjectId.isValid(id)) {
      return new NextResponse("Invalid image ID", { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const bucket = new GridFSBucket(db, { bucketName: "images" });

    const objectId = new ObjectId(id);

    // Find the file to get its content type
    const files = await bucket.find({ _id: objectId }).toArray();
    if (files.length === 0) {
      return new NextResponse("Image not found", { status: 404 });
    }

    const file = files[0] as any;
    const contentType = file.contentType || (file.metadata && file.metadata.contentType) || "image/jpeg";

    const downloadStream = bucket.openDownloadStream(objectId);

    // Convert Node.js readable stream to Web ReadableStream
    const webStream = new ReadableStream({
      start(controller) {
        downloadStream.on("data", (chunk) => controller.enqueue(chunk));
        downloadStream.on("end", () => controller.close());
        downloadStream.on("error", (error) => controller.error(error));
      },
    });

    return new NextResponse(webStream, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Error fetching image:", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}
