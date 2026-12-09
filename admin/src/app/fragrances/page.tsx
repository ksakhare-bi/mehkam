"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const FAMILIES = ["Floral", "Woody", "Oriental", "Fresh", "Sweet"] as const;

interface FragranceRow {
  id: string;
  name: string;
  family: string;
  scentProfile: string;
  eventApplications?: string[];
}

export default function AdminFragrancesPage() {
  const [items, setItems] = useState<FragranceRow[]>([]);
  const [name, setName] = useState("");
  const [family, setFamily] = useState<string>(FAMILIES[0]);
  const [scentProfile, setScentProfile] = useState("");
  const [topNotes, setTopNotes] = useState("");
  const [middleNotes, setMiddleNotes] = useState("");
  const [baseNotes, setBaseNotes] = useState("");
  const [eventApplications, setEventApplications] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [cloudinaryPublicId, setCloudinaryPublicId] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/fragrances")
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => {});
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/fragrances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          family,
          scentProfile,
          topNotes,
          middleNotes,
          baseNotes,
          eventApplications,
          imageUrl,
          cloudinaryPublicId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to add fragrance");
        return;
      }
      setItems((prev) => [...prev, data.item]);
      setName("");
      setScentProfile("");
      setTopNotes("");
      setMiddleNotes("");
      setBaseNotes("");
      setEventApplications("");
      setImageUrl("");
      setCloudinaryPublicId("");
      toast.success("Fragrance added");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/fragrances?id=${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete fragrance");
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Fragrance removed");
  }

  return (
    <AdminShell title="Fragrance Collection">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 jharokha-card p-6 space-y-4 h-fit"
        >
          <h2 className="font-display text-2xl text-royal">
            Add Fragrance Profile
          </h2>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Fragrance Name *
            </Label>
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Shahi Gulab & Mogra"
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Fragrance Family *
            </Label>
            <select
              value={family}
              onChange={(e) => setFamily(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-white border border-gold/45"
            >
              {FAMILIES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Scent Profile *
            </Label>
            <Textarea
              required
              rows={2}
              value={scentProfile}
              onChange={(e) => setScentProfile(e.target.value)}
              className="rounded-none bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Input
              value={topNotes}
              onChange={(e) => setTopNotes(e.target.value)}
              placeholder="Top notes"
              className="rounded-none bg-white text-xs"
            />
            <Input
              value={middleNotes}
              onChange={(e) => setMiddleNotes(e.target.value)}
              placeholder="Heart notes"
              className="rounded-none bg-white text-xs"
            />
            <Input
              value={baseNotes}
              onChange={(e) => setBaseNotes(e.target.value)}
              placeholder="Base notes"
              className="rounded-none bg-white text-xs"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Suggested Event Applications (comma separated)
            </Label>
            <Input
              value={eventApplications}
              onChange={(e) => setEventApplications(e.target.value)}
              placeholder="Wedding Mandap, Reception, Welcome Foyer"
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Fragrance Image (Cloudinary or URL)
            </Label>
            <CloudinaryUploadButton
              folder="mehkam-luxe/fragrances"
              accept="image/*"
              onUploaded={(res) => {
                setImageUrl(res.url);
                setCloudinaryPublicId(res.publicId);
              }}
            />
            <Input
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
            {saving ? "Saving..." : "Add Fragrance"}
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="jharokha-card p-5 flex items-start justify-between gap-4"
            >
              <div>
                <p className="eyebrow">{item.family}</p>
                <h3 className="mt-1 font-display text-2xl text-royal">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs text-charcoal/80">
                  {item.scentProfile}
                </p>
                {item.eventApplications && item.eventApplications.length > 0 ? (
                  <p className="mt-2 text-[11px] text-gold">
                    Applications: {item.eventApplications.join(" · ")}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                aria-label="Delete fragrance"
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
