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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const FAMILIES = ["Floral", "Woody", "Oriental", "Fresh", "Sweet"] as const;
const MAX_SCENT_PROFILE = 180;

interface FragranceRow {
  id: string;
  name: string;
  family: string;
  scentProfile: string;
  topNotes?: string;
  middleNotes?: string;
  baseNotes?: string;
  imageUrl?: string;
  eventApplications?: string[];
  order?: number;
}

export default function AdminFragrancesPage() {
  const [items, setItems] = useState<FragranceRow[]>([]);
  const [loading, setLoading] = useState(true);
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
  const [addOpen, setAddOpen] = useState(false);

  const [editing, setEditing] = useState<FragranceRow | null>(null);
  const [editApps, setEditApps] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<FragranceRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch("/api/fragrances")
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => {})
      .finally(() => setLoading(false));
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
      setItems(data.items || [...items, data.item]);
      setName("");
      setScentProfile("");
      setTopNotes("");
      setMiddleNotes("");
      setBaseNotes("");
      setEventApplications("");
      setImageUrl("");
      setCloudinaryPublicId("");
      setAddOpen(false);
      toast.success("Fragrance added");
    } finally {
      setSaving(false);
    }
  }

  function openEdit(item: FragranceRow) {
    setEditing({ ...item });
    setEditApps((item.eventApplications || []).join(", "));
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setUpdating(true);
    try {
      const res = await fetch("/api/fragrances", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing.id,
          name: editing.name,
          family: editing.family,
          scentProfile: editing.scentProfile,
          topNotes: editing.topNotes || "",
          middleNotes: editing.middleNotes || "",
          baseNotes: editing.baseNotes || "",
          eventApplications: editApps,
          imageUrl: editing.imageUrl || "",
          order: Math.max(1, editing.order ?? 1),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update fragrance");
        return;
      }
      setItems(
        data.items ||
          items
            .map((item) => (item.id === editing.id ? data.item : item))
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      );
      setEditing(null);
      toast.success("Fragrance updated");
    } finally {
      setUpdating(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/fragrances?id=${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Failed to delete fragrance");
        return;
      }
      const data = await res.json();
      setItems(
        data.items || items.filter((item) => item.id !== deleteTarget.id)
      );
      setDeleteTarget(null);
      toast.success("Fragrance removed");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <AdminShell title="Fragrance Collection">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground tabular-nums">
          {items.length > 0
            ? `${items.length} fragrance${items.length === 1 ? "" : "s"}`
            : "0 fragrances"}
        </p>
        <Button type="button" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" />
          Add Fragrance
        </Button>
      </div>

      <div className="space-y-4">
          {loading ? (
            <div className="rounded-lg border bg-card text-card-foreground shadow-xs p-10 flex items-center justify-center gap-3 text-xs text-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              <span>Loading fragrances...</span>
            </div>
          ) : (
            <div className="rounded-lg border bg-card text-card-foreground shadow-xs overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Family</TableHead>
                    <TableHead>Profile</TableHead>
                    <TableHead className="w-24 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => {
                    const notes = [
                      item.topNotes,
                      item.middleNotes,
                      item.baseNotes,
                    ]
                      .filter(Boolean)
                      .join(" · ");
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          {item.imageUrl ? (
                            <div className="relative h-12 w-12 overflow-hidden bg-muted rounded border border-border">
                              <Image
                                src={item.imageUrl}
                                alt={item.name}
                                fill
                                className="object-cover"
                                sizes="48px"
                              />
                            </div>
                          ) : (
                            <div className="h-12 w-12 rounded border border-border bg-muted" />
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-foreground">
                            {item.name}
                          </div>
                          {notes ? (
                            <div className="text-[11px] text-muted-foreground">
                              {notes}
                            </div>
                          ) : null}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="text-[10px] border-border text-muted-foreground"
                          >
                            {item.family}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {item.scentProfile}
                          </p>
                          {item.eventApplications &&
                          item.eventApplications.length > 0 ? (
                            <p className="mt-1 text-[11px] text-muted-foreground truncate">
                              {item.eventApplications.join(" · ")}
                            </p>
                          ) : null}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => openEdit(item)}
                              aria-label="Edit fragrance"
                              className="text-foreground hover:bg-muted"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => setDeleteTarget(item)}
                              aria-label="Delete fragrance"
                              className="text-red-700 hover:bg-red-50 hover:text-red-800"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
      </div>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-semibold text-2xl text-foreground">
              Add Fragrance Profile
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="space-y-2">
              <Label>Fragrance Name *</Label>
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Floral"
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label>Fragrance Family *</Label>
              <Select
                value={family}
                onValueChange={(val) => {
                  if (val) setFamily(val);
                }}
              >
                <SelectTrigger className="w-full h-10  bg-white border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-background border-border ">
                  {FAMILIES.map((f) => (
                    <SelectItem key={f} value={f}>
                      {f}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label>Scent Profile *</Label>
                <span
                  className={`text-[11px] tabular-nums ${
                    scentProfile.length >= MAX_SCENT_PROFILE
                      ? "text-red-700 font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  {scentProfile.length} / {MAX_SCENT_PROFILE}
                </span>
              </div>
              <Textarea
                required
                rows={2}
                maxLength={MAX_SCENT_PROFILE}
                value={scentProfile}
                onChange={(e) =>
                  setScentProfile(e.target.value.slice(0, MAX_SCENT_PROFILE))
                }
                className=" bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <Input
                value={topNotes}
                onChange={(e) => setTopNotes(e.target.value)}
                placeholder="Top notes"
                className=" bg-white text-xs"
              />
              <Input
                value={middleNotes}
                onChange={(e) => setMiddleNotes(e.target.value)}
                placeholder="Heart notes"
                className=" bg-white text-xs"
              />
              <Input
                value={baseNotes}
                onChange={(e) => setBaseNotes(e.target.value)}
                placeholder="Base notes"
                className=" bg-white text-xs"
              />
            </div>

            <div className="space-y-2">
              <Label>Suggested Event Applications (comma separated)</Label>
              <Input
                value={eventApplications}
                onChange={(e) => setEventApplications(e.target.value)}
                placeholder="Mandaps, Welcome Foyers, Daytime Celebrations"
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label>Fragrance Image (Cloudinary or URL)</Label>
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
                {saving ? "Saving..." : "Add Fragrance"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Fragrance Dialog */}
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
                  Edit Fragrance
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUpdate} className="space-y-4 mt-2">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <Label>
                      Fragrance Name *
                    </Label>
                    <Input
                      required
                      value={editing.name}
                      onChange={(e) =>
                        setEditing({ ...editing, name: e.target.value })
                      }
                      className=" bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>
                      Family *
                    </Label>
                    <Select
                      value={editing.family}
                      onValueChange={(val) => {
                        if (val) setEditing({ ...editing, family: val });
                      }}
                    >
                      <SelectTrigger className="w-full h-10  bg-white border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background border-border ">
                        {FAMILIES.map((f) => (
                          <SelectItem key={f} value={f}>
                            {f}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
                      Scent Profile *
                    </Label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        editing.scentProfile.length >= MAX_SCENT_PROFILE
                          ? "text-red-700 font-medium"
                          : "text-muted-foreground"
                      }`}
                    >
                      {editing.scentProfile.length} / {MAX_SCENT_PROFILE}
                    </span>
                  </div>
                  <Textarea
                    required
                    rows={2}
                    maxLength={MAX_SCENT_PROFILE}
                    value={editing.scentProfile}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        scentProfile: e.target.value.slice(
                          0,
                          MAX_SCENT_PROFILE
                        ),
                      })
                    }
                    className=" bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <Input
                    value={editing.topNotes || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, topNotes: e.target.value })
                    }
                    placeholder="Top notes"
                    className=" bg-white text-xs"
                  />
                  <Input
                    value={editing.middleNotes || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, middleNotes: e.target.value })
                    }
                    placeholder="Heart notes"
                    className=" bg-white text-xs"
                  />
                  <Input
                    value={editing.baseNotes || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, baseNotes: e.target.value })
                    }
                    placeholder="Base notes"
                    className=" bg-white text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
                    Event Applications (comma separated)
                  </Label>
                  <Input
                    value={editApps}
                    onChange={(e) => setEditApps(e.target.value)}
                    className=" bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
                    Image URL
                  </Label>
                  <CloudinaryUploadButton
                    folder="mehkam-luxe/fragrances"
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
        title="Delete Fragrance"
        itemName={deleteTarget?.name}
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </AdminShell>
  );
}
