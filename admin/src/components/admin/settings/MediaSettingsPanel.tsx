"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mediaUrl } from "@/lib/defaults";

const DEFAULT_MEDIA = {
  heroVideoUrl: mediaUrl("/images/hero-video.mp4"),
  heroImageUrl: mediaUrl("/images/home-hero.png"),
  essenceImageUrl: mediaUrl("/images/essence-mehkam.jpg"),
  aboutHeroUrl: mediaUrl("/images/hero-about-us.jpg"),
  servicesHeroUrl: mediaUrl("/images/hero-our-services.jpg"),
  experiencesHeroUrl: mediaUrl("/images/hero-fragrance-experiences.jpg"),
  whyHeroUrl: mediaUrl("/images/hero-why-choose-us.jpg"),
  contactHeroUrl: mediaUrl("/images/hero-contact-us.jpg"),
};

const MEDIA_FIELDS = [
  { key: "heroVideoUrl", label: "Home Hero Video (MP4)", resourceType: "video" },
  { key: "heroImageUrl", label: "Home Hero Fallback Image", resourceType: "image" },
  { key: "essenceImageUrl", label: "Essence of MEHKAM LUXE Image", resourceType: "image" },
  { key: "aboutHeroUrl", label: "About Us Hero", resourceType: "image" },
  { key: "servicesHeroUrl", label: "Our Services Hero", resourceType: "image" },
  { key: "experiencesHeroUrl", label: "Fragrance Experiences Hero", resourceType: "image" },
  { key: "whyHeroUrl", label: "Why Choose Us Hero", resourceType: "image" },
  { key: "contactHeroUrl", label: "Contact Us Hero", resourceType: "image" },
] as const;

export function MediaSettingsPanel() {
  const [form, setForm] = useState(DEFAULT_MEDIA);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setForm((prev) => ({
            heroVideoUrl: d.settings.heroVideoUrl || prev.heroVideoUrl,
            heroImageUrl: d.settings.heroImageUrl || prev.heroImageUrl,
            essenceImageUrl: d.settings.essenceImageUrl || prev.essenceImageUrl,
            aboutHeroUrl: d.settings.aboutHeroUrl || prev.aboutHeroUrl,
            servicesHeroUrl: d.settings.servicesHeroUrl || prev.servicesHeroUrl,
            experiencesHeroUrl:
              d.settings.experiencesHeroUrl || prev.experiencesHeroUrl,
            whyHeroUrl: d.settings.whyHeroUrl || prev.whyHeroUrl,
            contactHeroUrl: d.settings.contactHeroUrl || prev.contactHeroUrl,
          }));
        }
      })
      .catch(() => {
        toast.error("Failed to load hero & section media");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save media settings");
        return;
      }
      toast.success("Media URLs updated.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Card className="max-w-3xl">
        <CardContent className="p-6 text-sm text-muted-foreground">
          Loading media settings…
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-6xl">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {MEDIA_FIELDS.map((field) => (
              <div key={field.key} className="space-y-1.5">
                <Label>{field.label}</Label>
                <div className="flex gap-2">
                  <Input
                    value={form[field.key]}
                    onChange={(e) =>
                      setForm({ ...form, [field.key]: e.target.value })
                    }
                    placeholder="https://res.cloudinary.com/..."
                    className="text-xs flex-1"
                  />
                  <CloudinaryUploadButton
                    folder="mehkam-luxe/heroes"
                    accept={
                      field.resourceType === "video" ? "video/*" : "image/*"
                    }
                    label={
                      field.resourceType === "video" ? "Video" : "Upload"
                    }
                    onUploaded={({ url }) =>
                      setForm((prev) => ({ ...prev, [field.key]: url }))
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <Button type="submit" disabled={saving} className="gap-2">
              {saving ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Check className="size-4" />
              )}
              Save Media
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
