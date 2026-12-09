"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const CATEGORIES = [
  "Weddings",
  "Corporate Events",
  "Festivals",
  "Private Celebrations",
  "Fragrance Installations",
] as const;

interface GalleryRow {
  id: string;
  title: string;
  category: string;
  mediaType: "image" | "video";
  mediaUrl: string;
  location?: string;
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryRow[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [mediaUrl, setMediaUrl] = useState("");
  const [cloudinaryPublicId, setCloudinaryPublicId] = useState("");
  const [location, setLocation] = useState("");
  const [caption, setCaption] = useState("");
  const [isInstagramFeatured, setIsInstagramFeatured] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => {});
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!mediaUrl) {
      toast.error("Please upload media to Cloudinary or paste a media URL.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          mediaType,
          mediaUrl,
          cloudinaryPublicId,
          location,
          caption,
          isInstagramFeatured,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save gallery item");
        return;
      }
      setItems((prev) => [data.item, ...prev]);
      setTitle("");
      setMediaUrl("");
      setCloudinaryPublicId("");
      setLocation("");
      setCaption("");
      setIsInstagramFeatured(false);
      toast.success("Gallery item added");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/gallery?id=${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete gallery item");
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Gallery item deleted");
  }

  return (
    <AdminShell title="Gallery & Cloudinary Media">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 jharokha-card p-6 space-y-4 h-fit"
        >
          <h2 className="font-display text-2xl text-royal">Add New Media</h2>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Title *
            </Label>
            <Input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Udaipur Palace Courtyard"
              className="rounded-none bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label className="text-[11px] uppercase tracking-[0.16em]">
                Category
              </Label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-white border border-gold/45"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label className="text-[11px] uppercase tracking-[0.16em]">
                Media Type
              </Label>
              <select
                value={mediaType}
                onChange={(e) =>
                  setMediaType(e.target.value as "image" | "video")
                }
                className="w-full h-10 px-3 text-sm bg-white border border-gold/45"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Upload via Cloudinary or Paste URL *
            </Label>
            <CloudinaryUploadButton
              folder="mehkam-luxe/gallery"
              onUploaded={(res) => {
                setMediaUrl(res.url);
                setCloudinaryPublicId(res.publicId);
                setMediaType(res.resourceType);
              }}
            />
            <Input
              required
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder="https://res.cloudinary.com/..."
              className="rounded-none bg-white mt-2"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Location
            </Label>
            <Input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Jaipur, Rajasthan"
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Caption
            </Label>
            <Textarea
              rows={2}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="rounded-none bg-white"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-royal cursor-pointer">
            <input
              type="checkbox"
              checked={isInstagramFeatured}
              onChange={(e) => setIsInstagramFeatured(e.target.checked)}
            />
            <span>Feature in Instagram Feed section</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="btn-royal w-full disabled:opacity-60"
          >
            {saving ? "Saving..." : "Add to Gallery"}
          </button>
        </form>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 h-fit">
          {items.map((item) => (
            <div key={item.id} className="jharokha-card overflow-hidden">
              <div className="relative aspect-[4/3] bg-charcoal">
                {item.mediaType === "video" ? (
                  <video
                    src={item.mediaUrl}
                    controls
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={item.mediaUrl}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                )}
              </div>
              <div className="p-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                    {item.category}
                  </p>
                  <h3 className="font-display text-xl text-royal">
                    {item.title}
                  </h3>
                  {item.location ? (
                    <p className="text-[11px] text-charcoal/70">
                      {item.location}
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete gallery item"
                  className="p-2 text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
