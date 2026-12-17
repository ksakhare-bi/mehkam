"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DEFAULT_SITE_CONTACT } from "@/lib/defaults";

export function ContactSettingsPanel() {
  const [form, setForm] = useState(DEFAULT_SITE_CONTACT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setForm((prev) => ({
            brandName: d.settings.brandName ?? prev.brandName,
            tagline: d.settings.tagline ?? prev.tagline,
            phone: d.settings.phone ?? prev.phone,
            whatsappNumber: d.settings.whatsappNumber ?? prev.whatsappNumber,
            email: d.settings.email ?? prev.email,
            instagramHandle:
              d.settings.instagramHandle ?? prev.instagramHandle,
            instagramUrl: d.settings.instagramUrl ?? prev.instagramUrl,
            businessAddress:
              d.settings.businessAddress ?? prev.businessAddress,
            serviceLocations:
              d.settings.serviceLocations ?? prev.serviceLocations,
          }));
        }
      })
      .catch(() => {
        toast.error("Failed to load contact info");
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
        body: JSON.stringify({
          brandName: form.brandName.trim(),
          tagline: form.tagline.trim(),
          phone: form.phone.trim(),
          whatsappNumber: form.whatsappNumber.trim(),
          email: form.email.trim(),
          instagramHandle: form.instagramHandle.trim(),
          instagramUrl: form.instagramUrl.trim(),
          businessAddress: form.businessAddress.trim(),
          serviceLocations: form.serviceLocations.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update contact information");
        return;
      }
      toast.success("Contact info updated.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Card className="max-w-2xl">
        <CardContent className="p-6 text-sm text-muted-foreground">
          Loading contact information…
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Brand Name</Label>
              <Input
                required
                value={form.brandName}
                onChange={(e) =>
                  setForm({ ...form, brandName: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label>Tagline</Label>
              <Input
                required
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Display Phone</Label>
              <Input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 78030 59021"
              />
            </div>

            <div className="space-y-1.5">
              <Label>WhatsApp Number</Label>
              <Input
                required
                value={form.whatsappNumber}
                onChange={(e) =>
                  setForm({ ...form, whatsappNumber: e.target.value })
                }
                placeholder="917803059021"
                className="font-mono"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Email Address</Label>
              <Input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Mehkam.luxe@gmail.com"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Business Address</Label>
              <Input
                required
                value={form.businessAddress}
                onChange={(e) =>
                  setForm({ ...form, businessAddress: e.target.value })
                }
                placeholder="Indore, India"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Instagram URL</Label>
              <Input
                type="url"
                required
                value={form.instagramUrl}
                onChange={(e) =>
                  setForm({ ...form, instagramUrl: e.target.value })
                }
                placeholder="https://instagram.com/mehkam.luxe"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Instagram Handle</Label>
              <Input
                required
                value={form.instagramHandle}
                onChange={(e) =>
                  setForm({ ...form, instagramHandle: e.target.value })
                }
                placeholder="@mehkam.luxe"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Service Locations</Label>
            <Textarea
              required
              rows={2}
              value={form.serviceLocations}
              onChange={(e) =>
                setForm({ ...form, serviceLocations: e.target.value })
              }
              placeholder="Indore | Pan India"
            />
          </div>

          <div className="pt-1">
            <Button type="submit" disabled={saving} className="gap-2">
              {saving ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Check className="size-4" />
              )}
              Save Contact Info
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
