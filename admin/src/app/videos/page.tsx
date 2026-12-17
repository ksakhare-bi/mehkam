"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Film, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { Button } from "@/components/ui/button";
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

interface VideoRow {
  id: string;
  title: string;
  url: string;
  order?: number;
}

const PAGE_SIZE = 9;

export default function AdminVideosPage() {
  const [items, setItems] = useState<VideoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [order, setOrder] = useState("");
  const [cloudinaryPublicId, setCloudinaryPublicId] = useState("");
  const [saving, setSaving] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [editing, setEditing] = useState<VideoRow | null>(null);
  const [updating, setUpdating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<VideoRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch("/api/videos")
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          url,
          cloudinaryPublicId,
          ...(order ? { order: Number(order) } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to add video");
        return;
      }
      setItems(data.items || [...items, data.item]);
      setTitle("");
      setUrl("");
      setOrder("");
      setCloudinaryPublicId("");
      setAddOpen(false);
      toast.success("Video added");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setUpdating(true);
    try {
      const res = await fetch("/api/videos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update video");
        return;
      }
      setItems(
        data.items || items.map((i) => (i.id === editing.id ? data.item : i))
      );
      setEditing(null);
      toast.success("Video updated");
    } finally {
      setUpdating(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/videos?id=${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to delete video");
        return;
      }
      setItems(data.items || items.filter((i) => i.id !== deleteTarget.id));
      setDeleteTarget(null);
      toast.success("Video removed");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <AdminShell title="About Us Videos">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground tabular-nums">
          {items.length > 0
            ? `${items.length} video${items.length === 1 ? "" : "s"}`
            : "0 videos"}
        </p>
        <Button type="button" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" />
          Add Video
        </Button>
      </div>

      <div className="space-y-4">
          {loading ? (
            <div className="rounded-lg border bg-card text-card-foreground shadow-xs p-10 flex items-center justify-center gap-3 text-xs text-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              <span>Loading videos...</span>
            </div>
          ) : (
            (() => {
              const sorted = [...items].sort(
                (a, b) =>
                  (a.order ?? Number.MAX_SAFE_INTEGER) -
                  (b.order ?? Number.MAX_SAFE_INTEGER)
              );
              const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
              const safePage = Math.min(currentPage, totalPages);
              const paginated = sorted.slice(
                (safePage - 1) * PAGE_SIZE,
                safePage * PAGE_SIZE
              );

              return (
                <>
                  <div className="rounded-lg border bg-card text-card-foreground shadow-xs overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-16">Order</TableHead>
                          <TableHead className="w-28">Preview</TableHead>
                          <TableHead>Title</TableHead>
                          <TableHead className="w-24 text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginated.map((item, idx) => (
                          <TableRow key={item.id}>
                            <TableCell className="font-medium text-muted-foreground">
                              #{item.order ?? (safePage - 1) * PAGE_SIZE + idx + 1}
                            </TableCell>
                            <TableCell>
                              <div className="relative h-12 w-20 overflow-hidden bg-muted rounded border border-border">
                                <video
                                  src={item.url}
                                  muted
                                  playsInline
                                  preload="metadata"
                                  className="h-full w-full object-cover"
                                />
                                <span className="absolute top-1 left-1 inline-flex items-center rounded-full bg-primary/90 p-1 text-white">
                                  <Film className="h-2.5 w-2.5" />
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="max-w-xs">
                              <div className="font-medium text-foreground truncate">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-muted-foreground truncate">
                                {item.url}
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="inline-flex items-center justify-end gap-1">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => setEditing({ ...item })}
                                  aria-label="Edit video"
                                  className="text-foreground hover:bg-muted"
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => setDeleteTarget(item)}
                                  aria-label="Delete video"
                                  className="text-muted-foreground hover:text-red-700 hover:bg-red-50"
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

                  {sorted.length > 0 ? (
                    <div className="flex items-center justify-between pt-2">
                      <p className="text-xs text-muted-foreground">
                        Showing {(safePage - 1) * PAGE_SIZE + 1}–
                        {Math.min(safePage * PAGE_SIZE, sorted.length)} of{" "}
                        {sorted.length}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            setCurrentPage((p) => Math.max(1, p - 1))
                          }
                          disabled={safePage <= 1}
                          aria-label="Previous page"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        {Array.from(
                          { length: totalPages },
                          (_, i) => i + 1
                        ).map((page) => (
                          <Button
                            key={page}
                            type="button"
                            variant={page === safePage ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCurrentPage(page)}
                            aria-current={page === safePage ? "page" : undefined}
                          >
                            {page}
                          </Button>
                        ))}
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            setCurrentPage((p) => Math.min(totalPages, p + 1))
                          }
                          disabled={safePage >= totalPages}
                          aria-label="Next page"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ) : null}
                </>
              );
            })()
          )}
      </div>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-semibold text-2xl text-foreground">
              Add Gallery Video
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label>Video Title *</Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Mandap & Courtyard Scenting"
                className=" bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label>Video File (Cloudinary or URL) *</Label>
              <CloudinaryUploadButton
                folder="mehkam-luxe/videos"
                accept="video/*"
                label="Upload Video"
                onUploaded={(res) => {
                  setUrl(res.url);
                  setCloudinaryPublicId(res.publicId);
                }}
              />
              <Input
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://res.cloudinary.com/.../video.mp4"
                className=" bg-white mt-2"
              />
            </div>

            <div className="space-y-2">
              <Label>Display Order</Label>
              <Input
                type="number"
                min={1}
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                placeholder={`e.g. ${items.length + 1}`}
                className=" bg-white"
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
                {saving ? "Saving..." : "Add Video"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(editing)}
        onOpenChange={(open) => !open && setEditing(null)}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-semibold text-2xl text-foreground">
              Edit Video
            </DialogTitle>
          </DialogHeader>
          {editing ? (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="space-y-2">
                <Label>
                  Video Title *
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

              <div className="space-y-2">
                <Label>
                  Display Order
                </Label>
                <Input
                  type="number"
                  min={1}
                  value={editing.order ?? 1}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      order: Number(e.target.value) || 1,
                    })
                  }
                  className=" bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label>
                  Video File (Cloudinary or URL) *
                </Label>
                <CloudinaryUploadButton
                  folder="mehkam-luxe/videos"
                  accept="video/*"
                  label="Replace Video"
                  onUploaded={(res) =>
                    setEditing({
                      ...editing,
                      url: res.url,
                    })
                  }
                />
                <Input
                  required
                  value={editing.url}
                  onChange={(e) =>
                    setEditing({ ...editing, url: e.target.value })
                  }
                  className=" bg-white mt-2"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditing(null)}
                  className=" border-royal/30"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updating}
                  
                >
                  {updating ? "Updating..." : "Save Changes"}
                </Button>
              </div>
            </form>
          ) : null}
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Video"
        itemName={deleteTarget?.title}
        loading={deleting}
        onOpenChange={(open) => !open && !deleting && setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </AdminShell>
  );
}
