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
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md shadow-xl">
        <CardContent className="p-8 sm:p-10">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center gap-3">
              <Image
                src="/images/main-logo.png"
                alt="MEHKAM LUXE"
                width={52}
                height={52}
                priority
                className="h-12 w-12 object-contain"
              />
              <span className="flex flex-col items-start text-left leading-tight">
                <span className="text-lg font-semibold tracking-wide">
                  MEHKAM LUXE
                </span>
                <span className="text-xs text-muted-foreground">
                  Admin CRM
                </span>
              </span>
            </div>
            <h1 className="mt-5 text-2xl font-semibold">Admin Portal</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Sign in to manage enquiries, fragrances, services, experiences,
              and site settings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Admin Email</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                disabled={loading}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                disabled={loading}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
