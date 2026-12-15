"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { CloudinaryUploadButton } from "@/components/admin/CloudinaryUploadButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { mediaUrl } from "@/lib/defaults";

const DEFAULT_SETTINGS = {
  brandName: "MEHKAM LUXE",
  tagline: "Where Royal Traditions Meet the Art of Fragrance.",
  phone: "+91 78030 59021",
  whatsappNumber: "917803059021",
  email: "Mehkam.luxe@gmail.com",
  instagramHandle: "@mehkam.luxe",
  instagramUrl: "https://www.instagram.com/mehkam.luxe?cnvx=b24xbWk3NHBldWN3",
  businessAddress:
    "111, Devraj Complex, Opp. Sapna Sangeeta, Indore, India 452001",
  serviceLocations: "Indore | Pan India",
  heroVideoUrl: mediaUrl("/images/hero-video.mp4"),
  heroImageUrl: mediaUrl("/images/home-hero.png"),
  essenceImageUrl: mediaUrl("/images/essence-mehkam.jpg"),
  aboutHeroUrl: mediaUrl("/images/hero-about-us.jpg"),
  servicesHeroUrl: mediaUrl("/images/hero-our-services.jpg"),
  experiencesHeroUrl: mediaUrl("/images/hero-fragrance-experiences.jpg"),
  whyHeroUrl: mediaUrl("/images/hero-why-choose-us.jpg"),
  contactHeroUrl: mediaUrl("/images/hero-contact-us.jpg"),
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) setForm((prev) => ({ ...prev, ...d.settings }));
      })
      .catch(() => {});
  }, []);

  async function handleSave(e: React.FormEvent) {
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
        toast.error(data.error || "Failed to save settings");
        return;
      }
      toast.success("Site contact & brand settings updated");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell title="Site Contact & Brand Settings">
      <Card className="jharokha-card rounded-none max-w-3xl shadow-none">
        <CardContent className="p-7 sm:p-10">
          <form onSubmit={handleSave} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Brand Name
            </Label>
            <Input
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Tagline
            </Label>
            <Input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="rounded-none bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Business Phone
            </Label>
            <Input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              WhatsApp Number (digits with country code)
            </Label>
            <Input
              value={form.whatsappNumber}
              onChange={(e) =>
                setForm({ ...form, whatsappNumber: e.target.value })
              }
              className="rounded-none bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Business Email
            </Label>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-none bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] uppercase tracking-[0.16em]">
              Instagram Handle
            </Label>
            <Input
              value={form.instagramHandle}
              onChange={(e) =>
                setForm({ ...form, instagramHandle: e.target.value })
              }
              className="rounded-none bg-white"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-[11px] uppercase tracking-[0.16em]">
            Instagram Profile URL
          </Label>
          <Input
            value={form.instagramUrl}
            onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
            className="rounded-none bg-white"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-[11px] uppercase tracking-[0.16em]">
            Business Address
          </Label>
          <Input
            value={form.businessAddress}
            onChange={(e) =>
              setForm({ ...form, businessAddress: e.target.value })
            }
            className="rounded-none bg-white"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-[11px] uppercase tracking-[0.16em]">
            Service Locations
          </Label>
          <Textarea
            rows={2}
            value={form.serviceLocations}
            onChange={(e) =>
              setForm({ ...form, serviceLocations: e.target.value })
            }
            className="rounded-none bg-white"
          />
        </div>

        <div className="pt-4 border-t border-gold/25 space-y-4">
          <h2 className="font-display text-2xl text-royal">
            Hero &amp; Section Media (Cloudinary)
          </h2>
          <p className="text-xs text-charcoal/70">
            Upload or paste Cloudinary URLs for the homepage video, hero banners,
            and brand story image.
          </p>

          {(
            [
              {
                key: "heroVideoUrl",
                label: "Home Hero Video (MP4)",
                resourceType: "video",
              },
              {
                key: "heroImageUrl",
                label: "Home Hero Fallback Image",
                resourceType: "image",
              },
              {
                key: "essenceImageUrl",
                label: "Essence of MEHKAM LUXE Image",
                resourceType: "image",
              },
              {
                key: "aboutHeroUrl",
                label: "About Us Hero Image",
                resourceType: "image",
              },
              {
                key: "servicesHeroUrl",
                label: "Our Services Hero Image",
                resourceType: "image",
              },
              {
                key: "experiencesHeroUrl",
                label: "Fragrance Experiences Hero Image",
                resourceType: "image",
              },
              {
                key: "whyHeroUrl",
                label: "Why Choose Us Hero Image",
                resourceType: "image",
              },
              {
                key: "contactHeroUrl",
                label: "Contact Us Hero Image",
                resourceType: "image",
              },
            ] as const
          ).map((field) => (
            <div key={field.key} className="space-y-1.5">
              <Label className="text-[11px] uppercase tracking-[0.16em]">
                {field.label}
              </Label>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  value={form[field.key]}
                  onChange={(e) =>
                    setForm({ ...form, [field.key]: e.target.value })
                  }
                  placeholder="https://res.cloudinary.com/..."
                  className="rounded-none bg-white text-xs flex-1"
                />
                <CloudinaryUploadButton
                  folder="mehkam-luxe/heroes"
                  accept={field.resourceType === "video" ? "video/*" : "image/*"}
                  label={
                    field.resourceType === "video" ? "Upload Video" : "Upload"
                  }
                  onUploaded={({ url }) =>
                    setForm((prev) => ({ ...prev, [field.key]: url }))
                  }
                />
              </div>
            </div>
          ))}
        </div>

        <Button
          type="submit"
          disabled={saving}
          className="btn-royal h-auto disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Settings"}
        </Button>
      </form>
        </CardContent>
      </Card>
    </AdminShell>
  );
}
