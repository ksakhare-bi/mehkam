"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const DEFAULT_SETTINGS = {
  brandName: "MEHKAM LUXE",
  tagline: "Where Royal Traditions Meet the Art of Fragrance.",
  phone: "+91 98200 00000",
  whatsappNumber: "919820000000",
  email: "hello@mehkamluxe.com",
  instagramHandle: "@mehkamluxe",
  instagramUrl: "https://instagram.com/mehkamluxe",
  businessAddress: "Jaipur & Mumbai, India",
  serviceLocations:
    "Udaipur, Jaipur, Jodhpur, Delhi NCR, Mumbai, Goa & Destination Venues Across India",
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) setForm(d.settings);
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
      <form
        onSubmit={handleSave}
        className="jharokha-card p-7 sm:p-10 max-w-3xl space-y-5"
      >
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

        <button
          type="submit"
          disabled={saving}
          className="btn-royal disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </AdminShell>
  );
}
