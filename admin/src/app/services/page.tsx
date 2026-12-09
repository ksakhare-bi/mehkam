"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ServiceRow {
  id: string;
  numberLabel: string;
  title: string;
  shortDescription: string;
}

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceRow[]>([]);
  const [numberLabel, setNumberLabel] = useState("SERVICE 05");
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [highlights, setHighlights] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => {});
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!imageUrl) {
      toast.error("Please upload or provide an image URL.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          numberLabel,
          title,
          shortDescription,
          fullDescription,
          highlights,
          imageUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to add service");
        return;
      }
      setItems((prev) => [...prev, data.item]);
      setTitle("");
      setShortDescription("");
      setFullDescription("");
      setHighlights("");
      setImageUrl("");
      toast.success("Service added");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/services?id=${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete service");
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Service deleted");
  }

  return (
    <AdminShell title="Services Management">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 jharokha-card p-6 space-y-4 h-fit"
        >
          <h2 className="font-display text-2xl text-royal">Add Service</h2>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Label
            </Label>
            <Input
              value={numberLabel}
              onChange={(e) => setNumberLabel(e.target.value)}
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Service Title *
            </Label>
            <Input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Destination Weddings"
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Short Description *
            </Label>
            <Textarea
              required
              rows={2}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Full Description
            </Label>
            <Textarea
              rows={3}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Highlights (comma separated)
            </Label>
            <Input
              value={highlights}
              onChange={(e) => setHighlights(e.target.value)}
              placeholder="Mandap Scenting, Welcome Foyers"
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Image (Cloudinary or URL) *
            </Label>
            <CloudinaryUploadButton
              folder="mehkam-luxe/services"
              accept="image/*"
              onUploaded={(res) => setImageUrl(res.url)}
            />
            <Input
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://res.cloudinary.com/..."
              className="rounded-none bg-white mt-2"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn-royal w-full disabled:opacity-60"
          >
            {saving ? "Saving..." : "Add Service"}
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="jharokha-card p-5 flex items-start justify-between gap-4"
            >
              <div>
                <p className="eyebrow">{item.numberLabel}</p>
                <h3 className="mt-1 font-display text-2xl text-royal">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-charcoal/80">
                  {item.shortDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                aria-label="Delete service"
                className="p-2 text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
