"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  BarChart3,
  Briefcase,
  ChevronDown,
  Compass,
  ExternalLink,
  Film,
  Flower2,
  Globe,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Phone,
  Settings,
  X,
} from "lucide-react";
import { toast } from "sonner";

const ADMIN_NAV = [
  { href: "/", label: "Overview", Icon: LayoutDashboard },
  { href: "/enquiries", label: "Enquiries", Icon: MessageSquare },
  { href: "/fragrances", label: "Fragrances", Icon: Flower2 },
  { href: "/services", label: "Services", Icon: Briefcase },
  { href: "/experiences", label: "Experiences", Icon: Compass },
  { href: "/videos", label: "Videos", Icon: Film },
];

const SETTINGS_SUB_NAV = [
  { tab: "seo", href: "/settings?tab=seo", label: "SEO", Icon: Globe },
  {
    tab: "analytics",
    href: "/settings?tab=analytics",
    label: "Analytics",
    Icon: BarChart3,
  },
  {
    tab: "contact",
    href: "/settings?tab=contact",
    label: "Contact Info",
    Icon: Phone,
  },
  {
    tab: "media",
    href: "/settings?tab=media",
    label: "Hero & Media",
    Icon: ImageIcon,
  },
];

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isSettings = pathname.startsWith("/settings");
  const activeTab = searchParams.get("tab") || "seo";
  const [settingsOpen, setSettingsOpen] = useState(isSettings);

  useEffect(() => {
    if (isSettings) setSettingsOpen(true);
  }, [isSettings]);

  return (
    <>
      {ADMIN_NAV.map(({ href, label, Icon }) => {
        const active =
          href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-4 rounded-md px-3 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
              active
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>{label}</span>
          </Link>
        );
      })}

      <div>
        <button
          type="button"
          onClick={() => setSettingsOpen((prev) => !prev)}
          aria-expanded={settingsOpen}
          className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
            isSettings
              ? "bg-white/10 text-white"
              : "text-slate-300 hover:text-white hover:bg-white/5"
          }`}
        >
          <span className="flex items-center gap-3">
            <Settings className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>Settings</span>
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
              settingsOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {settingsOpen && (
          <div className="mt-1 ml-4 pl-3 border-l border-slate-700/80 flex flex-col gap-0.5">
            {SETTINGS_SUB_NAV.map(({ tab, href, label, Icon }) => {
              const active = isSettings && activeTab === tab;
              return (
                <Link
                  key={tab}
                  href={href}
                  onClick={onNavigate}
                  className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export function AdminShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Signed out");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Unable to sign out");
      setSigningOut(false);
    }
  }

  const publicUrl =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col lg:flex-row bg-slate-50 text-slate-900">
      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0"
          aria-label="MEHKAM LUXE Admin Home"
        >
          <Image
            src="/images/main-logo.png"
            alt="MEHKAM LUXE"
            width={40}
            height={40}
            priority
            className="h-9 w-9 object-contain"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide text-white">
              MEHKAM LUXE
            </span>
            <span className="text-[11px] text-slate-400">Admin CRM</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
          aria-expanded={mobileOpen}
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-md border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors"
        >
          <Menu className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation"
          className="lg:hidden fixed inset-0 z-50 bg-slate-900 text-white flex flex-col justify-between p-5 overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 shrink-0"
              >
                <Image
                  src="/images/main-logo.png"
                  alt="MEHKAM LUXE"
                  width={40}
                  height={40}
                  className="h-9 w-9 object-contain"
                />
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold tracking-wide text-white">
                    MEHKAM LUXE
                  </span>
                  <span className="text-[11px] text-slate-400">Admin CRM</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close admin menu"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-md border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1">
              <Suspense fallback={null}>
                <SidebarNav onNavigate={() => setMobileOpen(false)} />
              </Suspense>
            </nav>
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col gap-1">
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5"
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Website</span>
            </a>
            <button
              type="button"
              disabled={signingOut}
              onClick={handleLogout}
              className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 text-left disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" />
              <span>{signingOut ? "Signing out..." : "Sign out"}</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto w-68 bg-slate-900 text-white border-r border-slate-800 flex-col justify-between shrink-0">
        <div>
          <div className="px-5 py-4 border-b border-slate-800">
            <Link href="/" className="flex items-center gap-2.5 leading-tight">
              <Image
                src="/images/main-logo.png"
                alt="MEHKAM LUXE"
                width={40}
                height={40}
                priority
                className="h-9 w-9 object-contain shrink-0"
              />
              <span className="flex flex-col">
                <span className="text-sm font-semibold tracking-wide text-white">
                  MEHKAM LUXE
                </span>
                <span className="text-[11px] text-slate-400">Admin CRM</span>
              </span>
            </Link>
          </div>

          <nav className="p-4 flex flex-col ml-2 gap-1" aria-label="Admin Sidebar">
            <Suspense fallback={null}>
              <SidebarNav />
            </Suspense>
          </nav>
        </div>

        <div className="p-3 border-t ml-2 border-slate-800 flex flex-col gap-1">
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5"
          >
            <ExternalLink className="h-4 w-4" />
            <span>View Website</span>
          </a>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleLogout}
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 text-left disabled:opacity-60 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>{signingOut ? "Signing out..." : "Sign out"}</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 lg:h-screen lg:overflow-hidden">
        <div className="sticky top-16 z-20 lg:static lg:shrink-0 bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900">
              {title}
            </h1>
          </div>
        </div>
        <div className="flex-1 lg:overflow-y-auto px-4 sm:px-6 py-6">
          <div className="max-w-6xl mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
