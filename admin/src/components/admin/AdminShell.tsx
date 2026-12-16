"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Briefcase,
  Compass,
  ExternalLink,
  Film,
  Flower2,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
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
  { href: "/settings", label: "Site Settings", Icon: Settings },
];

export function AdminShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const pathname = usePathname();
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
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col lg:flex-row bg-cream text-charcoal">
      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-charcoal text-cream border-b border-gold/25 px-3 sm:px-6 h-18 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0"
          aria-label="MEHKAM LUXE Admin Home"
        >
          <Image
            src="/images/main-logo.png"
            alt="MEHKAM LUXE"
            width={56}
            height={56}
            priority
            className="h-12 w-12 object-contain"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-[0.2em] uppercase text-cream">
              MEHKAM
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.34em] uppercase text-gold-light">
              LUXE · ADMIN
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
          aria-expanded={mobileOpen}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-gold/50 text-cream hover:text-gold-light transition-colors"
        >
          <Menu className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation"
          className="lg:hidden fixed inset-0 z-50 bg-charcoal text-cream flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between border-b border-gold/25 pb-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 shrink-0"
              >
                <Image
                  src="/images/main-logo.png"
                  alt="MEHKAM LUXE"
                  width={56}
                  height={56}
                  className="h-12 w-12 object-contain"
                />
                <span className="flex flex-col leading-none">
                  <span className="font-display text-lg font-semibold tracking-[0.2em] uppercase text-cream">
                    MEHKAM
                  </span>
                  <span className="mt-1 text-[9px] font-medium tracking-[0.34em] uppercase text-gold-light">
                    LUXE · ADMIN
                  </span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close admin menu"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-gold-light border border-gold/50 hover:bg-gold hover:text-charcoal transition-colors"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {ADMIN_NAV.map(({ href, label, Icon }) => {
                const active =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? "bg-royal text-cream border border-gold/50"
                        : "text-cream/80 hover:text-gold-light hover:bg-white/5"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-gold/25 flex flex-col gap-3">
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-gold-light hover:underline"
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Public Website</span>
            </a>
            <button
              type="button"
              disabled={signingOut}
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-cream/80 hover:text-cream text-left disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" />
              <span>{signingOut ? "Signing Out..." : "Sign Out"}</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto w-68 jali-bg-charcoal text-cream border-r border-gold/25 flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-gold/25">
            <Link href="/" className="flex items-center gap-3 leading-none">
              <Image
                src="/images/main-logo.png"
                alt="MEHKAM LUXE"
                width={64}
                height={64}
                priority
                className="h-14 w-14 object-contain shrink-0"
              />
              <span className="flex flex-col">
                <span className="font-display text-xl font-semibold tracking-[0.2em] text-cream uppercase">
                  MEHKAM
                </span>
                <span className="text-[9.5px] font-medium tracking-[0.34em] text-gold-light uppercase mt-1">
                  LUXE · ADMIN
                </span>
              </span>
            </Link>
          </div>

          <nav className="p-4 flex flex-col gap-1.5" aria-label="Admin Sidebar">
            {ADMIN_NAV.map(({ href, label, Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] whitespace-nowrap transition-colors ${
                    active
                      ? "bg-royal text-cream border border-gold/50"
                      : "text-cream/80 hover:text-gold-light hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-gold/25 flex flex-col gap-2">
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-xs text-gold-light hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>View Public Website</span>
          </a>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-xs text-cream/80 hover:text-cream text-left disabled:opacity-60 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{signingOut ? "Signing Out..." : "Sign Out"}</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 lg:h-screen lg:overflow-hidden">
        <div className="sticky top-18 z-20 lg:static lg:shrink-0 bg-cream border-b border-gold/30 px-5 sm:px-8 lg:px-10 pt-3 sm:pt-4 pb-3">
          <div className="max-w-6xl mx-auto">
            <p className="eyebrow">MEHKAM LUXE Management</p>
            <h1 className="mt-0.5 font-display text-2xl sm:text-3xl font-semibold text-royal">
              {title}
            </h1>
          </div>
        </div>
        <div className="flex-1 lg:overflow-y-auto px-5 sm:px-8 lg:px-10 py-5 sm:py-6">
          <div className="max-w-6xl mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
