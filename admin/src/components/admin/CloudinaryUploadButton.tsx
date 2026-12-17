"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface UploadResult {
  url: string;
  publicId: string;
  resourceType: "image" | "video";
}

export function CloudinaryUploadButton({
  folder = "mehkam-luxe",
  accept = "image/*,video/*",
  onUploaded,
  label = "Upload to Cloudinary",
}: {
  folder?: string;
  accept?: string;
  onUploaded: (result: UploadResult) => void;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const signRes = await fetch("/api/cloudinary-sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder }),
      });

      const signData = await signRes.json();
      if (!signRes.ok) {
        toast.error(signData.error || "Cloudinary is not configured yet.");
        return;
      }

      const isVideo = file.type.startsWith("video/");
      const resourceType = isVideo ? "video" : "image";
      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signData.apiKey);
      formData.append("timestamp", String(signData.timestamp));
      formData.append("signature", signData.signature);
      formData.append("folder", signData.folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${signData.cloudName}/${resourceType}/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) {
        toast.error(uploadData.error?.message || "Cloudinary upload failed.");
        return;
      }

      onUploaded({
        url: uploadData.secure_url,
        publicId: uploadData.public_id,
        resourceType,
      });
      toast.success("Media uploaded to Cloudinary.");
    } catch {
      toast.error("Failed to upload media.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
      <Button
        type="button"
        variant="outline"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="gap-2"
      >
        <UploadCloud className="h-4 w-4" />
        <span>{uploading ? "Uploading..." : label}</span>
      </Button>
    </div>
  );
}
