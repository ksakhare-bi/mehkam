"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  ExternalLink,
  Flower2,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Settings,
} from "lucide-react";
import { toast } from "sonner";

const ADMIN_NAV = [
  { href: "/", label: "Overview", Icon: LayoutDashboard },
  { href: "/enquiries", label: "Enquiries", Icon: MessageSquare },
  { href: "/gallery", label: "Gallery & Media", Icon: ImageIcon },
  { href: "/fragrances", label: "Fragrances", Icon: Flower2 },
  { href: "/services", label: "Services", Icon: Briefcase },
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

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    toast.success("Signed out");
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-cream text-charcoal">
      <aside className="w-full lg:w-64 jali-bg-charcoal text-ivory border-b lg:border-b-0 lg:border-r border-gold/30 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-gold/25">
            <Link href="/" className="block leading-none">
              <span className="font-display text-2xl tracking-[0.2em] text-cream">
                MEHKAM
              </span>
              <span className="block text-[9px] tracking-[0.38em] text-gold uppercase mt-1">
                LUXE · ADMIN CMS
              </span>
            </Link>
          </div>

          <nav className="p-4 flex lg:flex-col gap-1.5 overflow-x-auto">
            {ADMIN_NAV.map(({ href, label, Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 px-4 py-2.5 text-xs uppercase tracking-[0.16em] whitespace-nowrap transition-colors ${
                    active
                      ? "bg-royal text-cream border border-gold/50"
                      : "text-ivory/75 hover:text-gold hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-gold/25 flex lg:flex-col gap-2">
          <a
            href={process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-xs text-gold hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>View Public Website</span>
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-xs text-ivory/75 hover:text-cream text-left"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="border-b border-gold/30 pb-5 mb-8">
            <p className="eyebrow">MEHKAM LUXE Management</p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl text-royal">
              {title}
            </h1>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
