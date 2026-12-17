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
  const [addOpen, setAddOpen] = useState(false);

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
      setAddOpen(false);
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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground tabular-nums">
          {items.length > 0
            ? `${items.length} service${items.length === 1 ? "" : "s"}`
            : "0 services"}
        </p>
        <Button type="button" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" />
          Add Service
        </Button>
      </div>

      <div className="space-y-4">
          {loading ? (
            <div className="rounded-lg border bg-card text-card-foreground shadow-xs p-10 flex items-center justify-center gap-3 text-xs text-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              <span>Loading services...</span>
            </div>
          ) : (
            <div className="rounded-lg border bg-card text-card-foreground shadow-xs overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">Image</TableHead>
                    <TableHead className="w-20">Label</TableHead>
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
                      <TableCell>
                        <Badge
                          variant="outline"
                          className="text-[10px] border-border text-muted-foreground"
                        >
                          {item.numberLabel}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-foreground">
                        {item.title}
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {item.fullDescription || item.shortDescription}
                        </p>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(item)}
                            aria-label="Edit service"
                            className="text-foreground hover:bg-muted"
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
              Add Service
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="space-y-2">
              <Label>Label</Label>
              <Input
                value={numberLabel}
                onChange={(e) => setNumberLabel(e.target.value)}
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label>Service Title *</Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Destination Weddings"
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label>Short Description *</Label>
                <span
                  className={`text-[11px] tabular-nums ${
                    shortDescription.length >= MAX_SHORT_DESC
                      ? "text-red-700 font-medium"
                      : "text-muted-foreground"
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
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label>Full Description (shown on Services page)</Label>
                <span
                  className={`text-[11px] tabular-nums ${
                    fullDescription.length >= MAX_FULL_DESC
                      ? "text-red-700 font-medium"
                      : "text-muted-foreground"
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
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label>Included Highlights (comma separated)</Label>
              <Input
                value={highlights}
                onChange={(e) => setHighlights(e.target.value)}
                placeholder="Mandap Scenting, Welcome Foyers"
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label>Image (Cloudinary or URL) *</Label>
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
                className=" bg-white mt-2"
              />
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
                {saving ? "Saving..." : "Add Service"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Service Dialog */}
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
                  Edit Service
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUpdate} className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>
                      Label
                    </Label>
                    <Input
                      value={editing.numberLabel}
                      onChange={(e) =>
                        setEditing({ ...editing, numberLabel: e.target.value })
                      }
                      className=" bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>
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
                      className=" bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>
                    Service Title *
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
                  <div className="flex items-center justify-between gap-2">
                    <Label>
                      Short Description *
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        editing.shortDescription.length >= MAX_SHORT_DESC
                          ? "text-red-700 font-medium"
                          : "text-muted-foreground"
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
                    className=" bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label>
                      Full Description
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        (editing.fullDescription || "").length >= MAX_FULL_DESC
                          ? "text-red-700 font-medium"
                          : "text-muted-foreground"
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
                    className=" bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
                    Highlights (comma separated)
                  </Label>
                  <Input
                    value={editHighlights}
                    onChange={(e) => setEditHighlights(e.target.value)}
                    className=" bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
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
        title="Delete Service"
        itemName={deleteTarget?.title}
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </AdminShell>
  );
}
