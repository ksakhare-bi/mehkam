"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Loader2, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const MAX_SHORT_DESC = 140;
const MAX_FULL_DESC = 380;

interface ServiceRow {
  id: string;
  numberLabel: string;
  title: string;
  shortDescription: string;
  fullDescription?: string;
  imageUrl?: string;
  highlights?: string[];
  order?: number;
}

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [numberLabel, setNumberLabel] = useState("SERVICE 05");
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [highlights, setHighlights] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);

  const [editing, setEditing] = useState<ServiceRow | null>(null);
  const [editHighlights, setEditHighlights] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServiceRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => {
        const list = (data.items || []) as ServiceRow[];
        setItems(list);
        setNumberLabel(`SERVICE ${String(list.length + 1).padStart(2, "0")}`);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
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
          fullDescription: fullDescription || shortDescription,
          highlights,
          imageUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to add service");
        return;
      }
      const next = data.items || [...items, data.item];
      setItems(next);
      setNumberLabel(`SERVICE ${String(next.length + 1).padStart(2, "0")}`);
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

  function openEdit(item: ServiceRow) {
    setEditing({ ...item });
    setEditHighlights((item.highlights || []).join(", "));
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setUpdating(true);
    try {
      const res = await fetch("/api/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing.id,
          numberLabel: editing.numberLabel,
          title: editing.title,
          shortDescription: editing.shortDescription,
          fullDescription: editing.fullDescription || editing.shortDescription,
          highlights: editHighlights,
          imageUrl: editing.imageUrl,
          order: Math.max(1, editing.order ?? 1),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update service");
        return;
      }
      setItems(
        data.items ||
          items
            .map((item) => (item.id === editing.id ? data.item : item))
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      );
      setEditing(null);
      toast.success("Service updated");
    } finally {
      setUpdating(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/services?id=${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Failed to delete service");
        return;
      }
      const data = await res.json();
      setItems(
        data.items || items.filter((item) => item.id !== deleteTarget.id)
      );
      setDeleteTarget(null);
      toast.success("Service deleted");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <AdminShell title="Services Management">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Card className="lg:col-span-5 jharokha-card rounded-none h-fit shadow-none lg:sticky lg:top-0">
          <CardHeader className="pb-2 pt-5">
            <CardTitle className="font-display text-xl text-royal">
              Add Service
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <form onSubmit={handleCreate} className="space-y-3">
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
                <div className="flex items-center justify-between gap-2">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Short Description *
                  </Label>
                  <span
                    className={`text-[11px] tabular-nums ${
                      shortDescription.length >= MAX_SHORT_DESC
                        ? "text-red-700 font-medium"
                        : "text-charcoal/60"
                    }`}
                  >
                    {shortDescription.length} / {MAX_SHORT_DESC}
                  </span>
                </div>
                <Textarea
                  required
                  rows={2}
                  maxLength={MAX_SHORT_DESC}
                  value={shortDescription}
                  onChange={(e) =>
                    setShortDescription(e.target.value.slice(0, MAX_SHORT_DESC))
                  }
                  className="rounded-none bg-white"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Full Description (shown on Services page)
                  </Label>
                  <span
                    className={`text-[11px] tabular-nums ${
                      fullDescription.length >= MAX_FULL_DESC
                        ? "text-red-700 font-medium"
                        : "text-charcoal/60"
                    }`}
                  >
                    {fullDescription.length} / {MAX_FULL_DESC}
                  </span>
                </div>
                <Textarea
                  rows={2}
                  maxLength={MAX_FULL_DESC}
                  value={fullDescription}
                  onChange={(e) =>
                    setFullDescription(e.target.value.slice(0, MAX_FULL_DESC))
                  }
                  className="rounded-none bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
                  Included Highlights (comma separated)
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

              <Button
                type="submit"
                disabled={saving}
                className="btn-royal w-full h-auto disabled:opacity-60"
              >
                {saving ? "Saving..." : "Add Service"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-7 space-y-4">
          {loading ? (
            <div className="jharokha-card p-10 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.18em] text-royal/80">
              <Loader2 className="h-4 w-4 animate-spin text-gold-text" />
              <span>Loading services...</span>
            </div>
          ) : (
            items.map((item) => (
            <Card
              key={item.id}
              className="jharokha-card rounded-none shadow-none"
            >
              <CardContent className="p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  {item.imageUrl ? (
                    <div className="relative h-24 w-28 shrink-0 overflow-hidden bg-charcoal/10 border border-gold/30">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                    </div>
                  ) : null}
                  <div className="min-w-0">
                    <Badge
                      variant="outline"
                      className="rounded-none text-[10px] uppercase tracking-[0.16em] border-gold/50 text-gold-text"
                    >
                      {item.numberLabel}
                    </Badge>
                    <h3 className="mt-1 font-display text-2xl text-royal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-charcoal/80 leading-relaxed line-clamp-2">
                      {item.fullDescription || item.shortDescription}
                    </p>
                    {item.highlights && item.highlights.length > 0 ? (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <Badge
                            key={h}
                            variant="outline"
                            className="rounded-none text-[10px] border-gold/35 text-charcoal/80"
                          >
                            ◆ {h}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 shrink-0">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => openEdit(item)}
                    aria-label="Edit service"
                    className="text-royal hover:bg-ivory/60"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeleteTarget(item)}
                    aria-label="Delete service"
                    className="text-red-700 hover:bg-red-50 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
          )}
        </div>
      </div>

      {/* Edit Service Dialog */}
      <Dialog
        open={Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      >
        <DialogContent className="bg-cream border border-gold/50 rounded-none sm:max-w-2xl max-h-[85vh] overflow-y-auto">
          {editing ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-royal">
                  Edit Service
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUpdate} className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-[11px] uppercase tracking-[0.16em]">
                      Label
                    </Label>
                    <Input
                      value={editing.numberLabel}
                      onChange={(e) =>
                        setEditing({ ...editing, numberLabel: e.target.value })
                      }
                      className="rounded-none bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[11px] uppercase tracking-[0.16em]">
                      Display Order
                    </Label>
                    <Input
                      type="number"
                      min={1}
                      max={Math.max(1, items.length)}
                      value={editing.order ?? ""}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          order:
                            e.target.value === ""
                              ? undefined
                              : Number(e.target.value),
                        })
                      }
                      className="rounded-none bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Service Title *
                  </Label>
                  <Input
                    required
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    className="rounded-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label className="text-[11px] uppercase tracking-[0.16em]">
                      Short Description *
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        editing.shortDescription.length >= MAX_SHORT_DESC
                          ? "text-red-700 font-medium"
                          : "text-charcoal/60"
                      }`}
                    >
                      {editing.shortDescription.length} / {MAX_SHORT_DESC}
                    </span>
                  </div>
                  <Textarea
                    required
                    rows={2}
                    maxLength={MAX_SHORT_DESC}
                    value={editing.shortDescription}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        shortDescription: e.target.value.slice(
                          0,
                          MAX_SHORT_DESC
                        ),
                      })
                    }
                    className="rounded-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label className="text-[11px] uppercase tracking-[0.16em]">
                      Full Description
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        (editing.fullDescription || "").length >= MAX_FULL_DESC
                          ? "text-red-700 font-medium"
                          : "text-charcoal/60"
                      }`}
                    >
                      {(editing.fullDescription || "").length} / {MAX_FULL_DESC}
                    </span>
                  </div>
                  <Textarea
                    rows={3}
                    maxLength={MAX_FULL_DESC}
                    value={editing.fullDescription || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        fullDescription: e.target.value.slice(0, MAX_FULL_DESC),
                      })
                    }
                    className="rounded-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Highlights (comma separated)
                  </Label>
                  <Input
                    value={editHighlights}
                    onChange={(e) => setEditHighlights(e.target.value)}
                    className="rounded-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Image URL
                  </Label>
                  <CloudinaryUploadButton
                    folder="mehkam-luxe/services"
                    accept="image/*"
                    onUploaded={(res) =>
                      setEditing({ ...editing, imageUrl: res.url })
                    }
                  />
                  <Input
                    value={editing.imageUrl || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, imageUrl: e.target.value })
                    }
                    className="rounded-none bg-white mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={updating}
                  className="btn-royal w-full h-auto disabled:opacity-60"
                >
                  {updating ? "Updating..." : "Save Changes"}
                </Button>
              </form>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete Service"
        itemName={deleteTarget?.title}
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </AdminShell>
  );
}
