"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  const [addOpen, setAddOpen] = useState(false);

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
      setAddOpen(false);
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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground tabular-nums">
          {items.length > 0
            ? `${items.length} experience${items.length === 1 ? "" : "s"}`
            : "0 experiences"}
        </p>
        <Button type="button" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" />
          Add Experience
        </Button>
      </div>

      <div className="space-y-4">
          {loading ? (
            <div className="rounded-lg border bg-card text-card-foreground shadow-xs p-10 flex items-center justify-center gap-3 text-xs text-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              <span>Loading experiences...</span>
            </div>
          ) : (
            <div className="rounded-lg border bg-card text-card-foreground shadow-xs overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">Image</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-24 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        {item.imageUrl ? (
                          <div className="relative h-12 w-16 overflow-hidden bg-muted rounded border border-border">
                            <Image
                              src={item.imageUrl}
                              alt={item.title}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          </div>
                        ) : (
                          <div className="h-12 w-16 rounded border border-border bg-muted" />
                        )}
                      </TableCell>
                      <TableCell className="font-medium text-foreground">
                        <div>{item.title}</div>
                        {item.suitableEvents &&
                        item.suitableEvents.length > 0 ? (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {item.suitableEvents.slice(0, 2).map((ev) => (
                              <Badge
                                key={ev}
                                variant="outline"
                                className="text-[10px] border-border text-muted-foreground"
                              >
                                {ev}
                              </Badge>
                            ))}
                          </div>
                        ) : null}
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(item)}
                            className="text-foreground hover:bg-muted"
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
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
      </div>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-semibold text-2xl text-foreground">
              Add Experience
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="space-y-2">
              <Label>Experience Title *</Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Heritage Courtyard Scenting"
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label>Description *</Label>
                <span
                  className={`text-[11px] tabular-nums ${
                    description.length >= MAX_EXP_DESC
                      ? "text-red-700 font-medium"
                      : "text-muted-foreground"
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
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label>Suitable Event Types (comma-separated)</Label>
              <Input
                value={suitableEvents}
                onChange={(e) => setSuitableEvents(e.target.value)}
                placeholder="Palace Weddings, Heritage Havelis, Destination Resorts"
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label>Fragrance Selection Approach</Label>
                <span
                  className={`text-[11px] tabular-nums ${
                    selectionApproach.length >= MAX_APPROACH
                      ? "text-red-700 font-medium"
                      : "text-muted-foreground"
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
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label>Experience Image *</Label>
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
                  className=" bg-white text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setAddOpen(false)}
                className=" border-royal/30"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Experience"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Experience Dialog */}
      <Dialog
        open={Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      >
        <DialogContent className="sm:sm:max-w-2xl max-h-[85vh] overflow-y-auto">
          {editing ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-semibold text-2xl text-foreground">
                  Edit Experience
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUpdate} className="space-y-4 mt-2">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-1.5">
                    <Label>
                      Experience Title *
                    </Label>
                    <Input
                      required
                      value={editing.title}
                      onChange={(e) =>
                        setEditing({ ...editing, title: e.target.value })
                      }
                      className=" bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>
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
                      className=" bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label>
                      Description *
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        editing.description.length >= MAX_EXP_DESC
                          ? "text-red-700 font-medium"
                          : "text-muted-foreground"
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
                    className=" bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
                    Suitable Event Types (comma-separated)
                  </Label>
                  <Input
                    value={editEvents}
                    onChange={(e) => setEditEvents(e.target.value)}
                    className=" bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label>
                      Fragrance Selection Approach
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        (editing.selectionApproach || "").length >= MAX_APPROACH
                          ? "text-red-700 font-medium"
                          : "text-muted-foreground"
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
                    className=" bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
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
                    className=" bg-white mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={updating}
                  className="w-full"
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
