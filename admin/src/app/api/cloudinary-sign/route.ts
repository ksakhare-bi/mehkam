import { NextResponse } from "next/server";
import {
  createUploadSignature,
  isCloudinaryConfigured,
} from "@/lib/cloudinary";

export async function POST(request: Request) {
  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        error:
          "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in admin/.env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json().catch(() => ({}));
    const folder =
      typeof body.folder === "string" && body.folder.trim()
        ? body.folder.trim()
        : "mehkam-luxe";
    return NextResponse.json(createUploadSignature(folder));
  } catch (error) {
    console.error("Cloudinary signature error:", error);
    return NextResponse.json(
      { error: "Unable to sign upload request." },
      { status: 500 }
    );
  }
}
