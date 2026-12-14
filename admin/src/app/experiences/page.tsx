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

const MAX_EXP_DESC = 200;
const MAX_APPROACH = 140;

interface ExperienceRow {
  id: string;
  title: string;
  description: string;
  suitableEvents?: string[];
  selectionApproach?: string;
  imageUrl?: string;
  order?: number;
}

export default function AdminExperiencesPage() {
  const [items, setItems] = useState<ExperienceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [suitableEvents, setSuitableEvents] = useState("");
  const [selectionApproach, setSelectionApproach] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [cloudinaryPublicId, setCloudinaryPublicId] = useState("");
  const [saving, setSaving] = useState(false);

  const [editing, setEditing] = useState<ExperienceRow | null>(null);
  const [editEvents, setEditEvents] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ExperienceRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch("/api/experiences")
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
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
      const res = await fetch("/api/experiences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          suitableEvents,
          selectionApproach,
          imageUrl,
          cloudinaryPublicId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to add experience");
        return;
      }
      setItems(data.items || [...items, data.item]);
      setTitle("");
      setDescription("");
      setSuitableEvents("");
      setSelectionApproach("");
      setImageUrl("");
      setCloudinaryPublicId("");
      toast.success("Experience added");
    } finally {
      setSaving(false);
    }
  }

  function openEdit(item: ExperienceRow) {
    setEditing({ ...item });
    setEditEvents((item.suitableEvents || []).join(", "));
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setUpdating(true);
    try {
      const res = await fetch("/api/experiences", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing.id,
          title: editing.title,
          description: editing.description,
          suitableEvents: editEvents,
          selectionApproach: editing.selectionApproach || "",
          imageUrl: editing.imageUrl || "",
          order: Math.max(1, editing.order ?? 1),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update experience");
        return;
      }
      setItems(
        data.items ||
          items
            .map((item) => (item.id === editing.id ? data.item : item))
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      );
      setEditing(null);
      toast.success("Experience updated");
    } finally {
      setUpdating(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/experiences?id=${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Failed to delete experience");
        return;
      }
      const data = await res.json();
      setItems(
        data.items || items.filter((item) => item.id !== deleteTarget.id)
      );
      setDeleteTarget(null);
      toast.success("Experience deleted");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <AdminShell title="Fragrance Experiences">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Card className="lg:col-span-5 jharokha-card rounded-none h-fit shadow-none lg:sticky lg:top-0">
          <CardHeader className="pb-2 pt-5">
            <CardTitle className="font-display text-xl text-royal">
              Add Experience
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
                  Experience Title *
                </Label>
                <Input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Heritage Courtyard Scenting"
                  className="rounded-none bg-white"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Description *
                  </Label>
                  <span
                    className={`text-[11px] tabular-nums ${
                      description.length >= MAX_EXP_DESC
                        ? "text-red-700 font-medium"
                        : "text-charcoal/60"
                    }`}
                  >
                    {description.length} / {MAX_EXP_DESC}
                  </span>
                </div>
                <Textarea
                  required
                  rows={2}
                  maxLength={MAX_EXP_DESC}
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value.slice(0, MAX_EXP_DESC))
                  }
                  className="rounded-none bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
                  Suitable Event Types (comma-separated)
                </Label>
                <Input
                  value={suitableEvents}
                  onChange={(e) => setSuitableEvents(e.target.value)}
                  placeholder="Palace Weddings, Heritage Havelis, Destination Resorts"
                  className="rounded-none bg-white"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Fragrance Selection Approach
                  </Label>
                  <span
                    className={`text-[11px] tabular-nums ${
                      selectionApproach.length >= MAX_APPROACH
                        ? "text-red-700 font-medium"
                        : "text-charcoal/60"
                    }`}
                  >
                    {selectionApproach.length} / {MAX_APPROACH}
                  </span>
                </div>
                <Textarea
                  rows={2}
                  maxLength={MAX_APPROACH}
                  value={selectionApproach}
                  onChange={(e) =>
                    setSelectionApproach(e.target.value.slice(0, MAX_APPROACH))
                  }
                  placeholder="Matched to floral decor, time of day, and airflow."
                  className="rounded-none bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
                  Experience Image *
                </Label>
                <div className="flex flex-col gap-2">
                  <CloudinaryUploadButton
                    folder="mehkam-luxe/experiences"
                    accept="image/*"
                    label="Upload to Cloudinary"
                    onUploaded={({ url, publicId }) => {
                      setImageUrl(url);
                      setCloudinaryPublicId(publicId);
                    }}
                  />
                  <Input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://res.cloudinary.com/..."
                    className="rounded-none bg-white text-xs"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={saving}
                className="btn-royal w-full h-auto disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Experience"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-7 space-y-4">
          {loading ? (
            <div className="jharokha-card p-10 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.18em] text-royal/80">
              <Loader2 className="h-4 w-4 animate-spin text-gold-text" />
              <span>Loading experiences...</span>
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
                    <h3 className="font-display text-2xl text-royal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-charcoal/80 leading-relaxed">
                      {item.description}
                    </p>
                    {item.selectionApproach ? (
                      <p className="mt-2 text-[11px] text-charcoal/75">
                        <span className="uppercase tracking-[0.14em] text-gold-text font-medium">
                          Approach:{" "}
                        </span>
                        {item.selectionApproach}
                      </p>
                    ) : null}
                    {item.suitableEvents && item.suitableEvents.length > 0 ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.suitableEvents.map((ev) => (
                          <Badge
                            key={ev}
                            variant="outline"
                            className="rounded-none text-[10px] border-gold/40 text-gold-text"
                          >
                            ◆ {ev}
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
                    className="text-royal hover:bg-ivory/60"
                    aria-label="Edit experience"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeleteTarget(item)}
                    className="text-red-700 hover:bg-red-50 hover:text-red-800"
                    aria-label="Delete experience"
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

      {/* Edit Experience Dialog */}
      <Dialog
        open={Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      >
        <DialogContent className="bg-cream border border-gold/50 rounded-none sm:max-w-lg max-h-[85vh] overflow-y-auto">
          {editing ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-royal">
                  Edit Experience
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUpdate} className="space-y-4 mt-2">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-1.5">
                    <Label className="text-[11px] uppercase tracking-[0.16em]">
                      Experience Title *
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
                    <Label className="text-[11px] uppercase tracking-[0.16em]">
                      Order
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
                  <div className="flex items-center justify-between gap-2">
                    <Label className="text-[11px] uppercase tracking-[0.16em]">
                      Description *
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        editing.description.length >= MAX_EXP_DESC
                          ? "text-red-700 font-medium"
                          : "text-charcoal/60"
                      }`}
                    >
                      {editing.description.length} / {MAX_EXP_DESC}
                    </span>
                  </div>
                  <Textarea
                    required
                    rows={3}
                    maxLength={MAX_EXP_DESC}
                    value={editing.description}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        description: e.target.value.slice(0, MAX_EXP_DESC),
                      })
                    }
                    className="rounded-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Suitable Event Types (comma-separated)
                  </Label>
                  <Input
                    value={editEvents}
                    onChange={(e) => setEditEvents(e.target.value)}
                    className="rounded-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label className="text-[11px] uppercase tracking-[0.16em]">
                      Fragrance Selection Approach
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        (editing.selectionApproach || "").length >= MAX_APPROACH
                          ? "text-red-700 font-medium"
                          : "text-charcoal/60"
                      }`}
                    >
                      {(editing.selectionApproach || "").length} / {MAX_APPROACH}
                    </span>
                  </div>
                  <Textarea
                    rows={2}
                    maxLength={MAX_APPROACH}
                    value={editing.selectionApproach || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        selectionApproach: e.target.value.slice(0, MAX_APPROACH),
                      })
                    }
                    className="rounded-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[11px] uppercase tracking-[0.16em]">
                    Image URL
                  </Label>
                  <CloudinaryUploadButton
                    folder="mehkam-luxe/experiences"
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
        title="Delete Experience"
        itemName={deleteTarget?.title}
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </AdminShell>
  );
}
