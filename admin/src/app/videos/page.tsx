"use client";

import { useEffect, useState } from "react";
import { Film, Loader2, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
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

interface VideoRow {
  id: string;
  title: string;
  url: string;
  order?: number;
}

export default function AdminVideosPage() {
  const [items, setItems] = useState<VideoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [cloudinaryPublicId, setCloudinaryPublicId] = useState("");
  const [saving, setSaving] = useState(false);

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
      setCloudinaryPublicId("");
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:h-full">
        <Card className="lg:col-span-5 jharokha-card rounded-none shadow-none lg:sticky lg:top-0">
          <CardHeader className="pb-4">
            <CardTitle className="font-display text-2xl text-royal">
              Add Gallery Video
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
                  Video Title *
                </Label>
                <Input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Mandap & Courtyard Scenting"
                  className="rounded-none bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
                  Video File (Cloudinary or URL) *
                </Label>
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
                  className="rounded-none bg-white mt-2"
                />
              </div>

              <Button
                type="submit"
                disabled={saving}
                className="btn-royal w-full h-auto disabled:opacity-60"
              >
                {saving ? "Saving..." : "Add Video"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-7 lg:h-full lg:overflow-y-auto lg:pr-2 space-y-4">
          {loading ? (
            <div className="jharokha-card p-10 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.18em] text-royal/80">
              <Loader2 className="h-4 w-4 animate-spin text-gold-text" />
              <span>Loading videos...</span>
            </div>
          ) : (
            items.map((item) => (
              <Card
                key={item.id}
                className="jharokha-card rounded-none shadow-none"
              >
                <CardContent className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative h-20 w-32 shrink-0 overflow-hidden bg-charcoal/10 border border-gold/30">
                      <video
                        src={item.url}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-royal/90 px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-white">
                        <Film className="h-2.5 w-2.5" /> Video
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl text-royal truncate">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] text-charcoal/65 truncate">
                        {item.url}
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 shrink-0">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setEditing({ ...item })}
                      aria-label="Edit video"
                      className="text-royal hover:bg-ivory/60"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(item)}
                      aria-label="Delete video"
                      className="text-charcoal/60 hover:text-red-700 hover:bg-red-50"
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

      <Dialog
        open={Boolean(editing)}
        onOpenChange={(open) => !open && setEditing(null)}
      >
        <DialogContent className="bg-cream border-gold/40 rounded-none max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-royal">
              Edit Video
            </DialogTitle>
          </DialogHeader>
          {editing ? (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
                  Video Title *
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

              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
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
                  className="rounded-none bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[11px] uppercase tracking-[0.16em]">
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
                  className="rounded-none bg-white mt-2"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditing(null)}
                  className="rounded-none border-royal/30"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updating}
                  className="btn-royal h-auto"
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
