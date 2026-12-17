"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { AnalyticsSettingsPanel } from "@/components/admin/settings/AnalyticsSettingsPanel";
import { ContactSettingsPanel } from "@/components/admin/settings/ContactSettingsPanel";
import { MediaSettingsPanel } from "@/components/admin/settings/MediaSettingsPanel";
import { SeoSettingsPanel } from "@/components/admin/settings/SeoSettingsPanel";

type SettingsTab = "seo" | "analytics" | "contact" | "media";

const TAB_TITLES: Record<SettingsTab, string> = {
  seo: "Settings · SEO",
  analytics: "Settings · Analytics",
  contact: "Settings · Contact Info",
  media: "Settings · Hero & Media",
};

function SettingsContent() {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab");
  const tab: SettingsTab =
    rawTab === "analytics" || rawTab === "contact" || rawTab === "media"
      ? rawTab
      : "seo";

  return (
    <AdminShell title={TAB_TITLES[tab]}>
      {tab === "seo" && <SeoSettingsPanel />}
      {tab === "analytics" && <AnalyticsSettingsPanel />}
      {tab === "contact" && <ContactSettingsPanel />}
      {tab === "media" && <MediaSettingsPanel />}
    </AdminShell>
  );
}

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={null}>
      <SettingsContent />
    </Suspense>
  );
}
