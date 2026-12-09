"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Invalid credentials");
        return;
      }
      toast.success("Welcome to MEHKAM LUXE Admin");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Sign in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen jali-bg-charcoal flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-cream border border-gold/50 p-8 sm:p-10 shadow-2xl">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 rounded-full border border-gold flex items-center justify-center text-royal">
            <Lock className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <p className="mt-4 eyebrow">MEHKAM LUXE</p>
          <h1 className="mt-2 font-display text-3xl text-royal">
            Admin Portal
          </h1>
          <p className="mt-2 text-xs text-charcoal/75">
            Sign in to manage enquiries, gallery media, fragrances, and site
            settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-[11px] uppercase tracking-[0.18em] text-royal"
            >
              Admin Email
            </Label>
            <Input
              id="email"
              type="email"
              required
              placeholder="admin@mehkamluxe.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-none bg-white border-gold/45"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-[11px] uppercase tracking-[0.18em] text-royal"
            >
              Password
            </Label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-none bg-white border-gold/45"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-royal w-full disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
