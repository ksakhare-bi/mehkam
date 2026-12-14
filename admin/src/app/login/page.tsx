"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
        setLoading(false);
        return;
      }
      toast.success("Welcome to MEHKAM LUXE Admin");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Sign in failed");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen jali-bg-charcoal flex items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md bg-cream border-gold/50 rounded-none shadow-2xl">
        <CardContent className="p-8 sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center gap-3">
            <Image
              src="/images/main-logo.png"
              alt="MEHKAM LUXE"
              width={64}
              height={64}
              priority
              className="h-14 w-14 object-contain"
            />
            <span className="flex flex-col items-start text-left leading-none">
              <span className="font-display text-2xl font-semibold tracking-[0.22em] uppercase text-royal">
                MEHKAM
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.42em] uppercase text-gold-text">
                LUXE
              </span>
            </span>
          </div>
          <h1 className="mt-5 font-display text-3xl font-semibold text-royal">
            Admin Portal
          </h1>
          <p className="mt-2 text-xs text-charcoal/75">
            Sign in to manage enquiries, fragrances, services, experiences, and
            site settings.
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
              placeholder="Enter Your Email Address"
              value={email}
              disabled={loading}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-none bg-white border-gold/45 disabled:opacity-60 disabled:cursor-not-allowed placeholder:text-gray-400"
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
              disabled={loading}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-none bg-white border-gold/45 disabled:opacity-60 disabled:cursor-not-allowed "
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="btn-royal w-full h-auto disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>
        </CardContent>
      </Card>
    </div>
  );
}
