"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Check, Loader2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_SEO_PAGES,
  type SeoPageItem,
  type SeoPageKey,
} from "@/lib/defaults";

export function SeoSettingsPanel() {
  const [pages, setPages] = useState<SeoPageItem[]>(DEFAULT_SEO_PAGES);
  const [activeKey, setActiveKey] = useState<SeoPageKey>("home");
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ogTitle, setOgTitle] = useState("");
  const [ogDescription, setOgDescription] = useState("");
  const [ogImage, setOgImage] = useState("");
  const [keywordsText, setKeywordsText] = useState("");

  const [saving, setSaving] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  const syncForm = useCallback((page: SeoPageItem) => {
    setTitle(page.title);
    setDescription(page.description);
    setOgTitle(page.ogTitle);
    setOgDescription(page.ogDescription);
    setOgImage(page.ogImage);
    setKeywordsText(page.keywords.join(", "));
  }, []);

  useEffect(() => {
    setLoading(true);
    fetch("/api/settings/seo")
      .then((r) => r.json())
      .then((d) => {
        const list: SeoPageItem[] = Array.isArray(d.pages)
          ? d.pages
          : DEFAULT_SEO_PAGES;
        setPages(list);
        const current = list.find((p) => p.pageKey === activeKey) ?? list[0];
        if (current) {
          setActiveKey(current.pageKey);
          syncForm(current);
        }
      })
      .catch(() => {
        const fallback = DEFAULT_SEO_PAGES[0];
        if (fallback) syncForm(fallback);
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectPage = (val: string | null) => {
    if (!val) return;
    const key = val as SeoPageKey;
    setActiveKey(key);
    const found = pages.find((p) => p.pageKey === key);
    if (found) syncForm(found);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const keywords = keywordsText
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/settings/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageKey: activeKey,
          title: title.trim(),
          description: description.trim(),
          ogTitle: ogTitle.trim(),
          ogDescription: ogDescription.trim(),
          ogImage: ogImage.trim(),
          keywords,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update SEO settings");
        return;
      }
      const updated = data.page as SeoPageItem;
      setPages((prev) =>
        prev.map((p) => (p.pageKey === activeKey ? updated : p))
      );
      syncForm(updated);
      toast.success(`SEO updated for ${updated.pageName}.`);
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmReset = async () => {
    setResetting(true);
    try {
      const res = await fetch("/api/settings/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageKey: activeKey }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to reset SEO");
        return;
      }
      const reset = data.page as SeoPageItem;
      setPages((prev) =>
        prev.map((p) => (p.pageKey === activeKey ? reset : p))
      );
      syncForm(reset);
      toast.success(`Reset "${reset.pageName}" SEO to defaults.`);
      setConfirmResetOpen(false);
    } finally {
      setResetting(false);
    }
  };

  const activePage = pages.find((p) => p.pageKey === activeKey);

  if (loading) {
    return (
      <Card className="max-w-2xl">
        <CardContent className="p-6 text-sm text-muted-foreground">
          Loading SEO settings…
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7 xl:col-span-8">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Label>Page</Label>
              <Select value={activeKey} onValueChange={handleSelectPage}>
                <SelectTrigger className="w-full sm:w-auto sm:min-w-[280px]">
                  <SelectValue />
                </SelectTrigger>
              <SelectContent>
                {pages.map((p) => (
                  <SelectItem key={p.pageKey} value={p.pageKey}>
                    {p.pageName} ({p.path})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setConfirmResetOpen(true)}
            disabled={resetting || saving}
            className="gap-1.5"
          >
            {resetting ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <RotateCcw className="size-3.5" />
            )}
            Reset Default
          </Button>
        </CardHeader>

        <CardContent className="pt-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Meta Title</Label>
              <Input
                required
                minLength={2}
                maxLength={180}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Meta Description</Label>
              <Textarea
                required
                minLength={10}
                maxLength={500}
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>OG Title</Label>
                <Input
                  required
                  minLength={2}
                  maxLength={180}
                  value={ogTitle}
                  onChange={(e) => setOgTitle(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label>OG Image URL</Label>
                <div className="flex gap-2">
                  <Input
                    required
                    maxLength={500}
                    value={ogImage}
                    onChange={(e) => setOgImage(e.target.value)}
                    placeholder="/images/home-hero.png"
                    className="flex-1"
                  />
                  <CloudinaryUploadButton
                    folder="mehkam-luxe/seo"
                    accept="image/*"
                    label="Upload"
                    onUploaded={({ url }) => setOgImage(url)}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>OG Description</Label>
              <Textarea
                required
                minLength={5}
                maxLength={500}
                rows={2}
                value={ogDescription}
                onChange={(e) => setOgDescription(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Keywords (comma-separated)</Label>
              <Input
                value={keywordsText}
                onChange={(e) => setKeywordsText(e.target.value)}
                placeholder="MEHKAM LUXE, wedding fragrance India"
              />
            </div>

            <div className="pt-1">
              <Button
                type="submit"
                disabled={saving || resetting}
                className="gap-2"
              >
                {saving ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Check className="size-4" />
                )}
                Save SEO
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {activePage && (
        <Card className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-6">
          <CardHeader className="border-b pb-3">
            <p className="text-sm font-medium">Search Preview</p>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="rounded-lg border bg-muted/40 p-4">
              <p className="truncate font-mono text-[11px] text-muted-foreground">
                https://mehkamluxe.com
                {activePage.path === "/" ? "" : activePage.path}
              </p>
              <p className="mt-1 line-clamp-1 text-base font-medium text-[#1a0dab]">
                {title || "Page Title"}
              </p>
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                {description || "Page description preview..."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>

      <Dialog
        open={confirmResetOpen}
        onOpenChange={(open) => {
          if (!resetting) setConfirmResetOpen(open);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reset SEO to Defaults</DialogTitle>
            <DialogDescription>
              Reset SEO metadata for “{activePage?.pageName ?? ""}” back to its
              default values?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 flex flex-row justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={resetting}
              onClick={() => setConfirmResetOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={resetting}
              onClick={handleConfirmReset}
              className="gap-1.5"
            >
              {resetting && <Loader2 className="size-3.5 animate-spin" />}
              Reset Defaults
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
