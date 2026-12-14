import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { AdminUserModel } from "@/models/AdminUser";
import { ADMIN_COOKIE_NAME, signAdminToken } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Valid email and password are required." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const password = parsed.data.password;

    const conn = await connectDB();
    let userPayload: {
      sub: string;
      email: string;
      name: string;
      role: string;
    } | null = null;

    if (conn) {
      const user = await AdminUserModel.findOne({ email }).lean();
      if (user && (await bcrypt.compare(password, user.passwordHash))) {
        userPayload = {
          sub: String(user._id),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      } else if (!user) {
        const defaultEmail = process.env.ADMIN_DEFAULT_EMAIL?.toLowerCase();
        const defaultPass = process.env.ADMIN_DEFAULT_PASSWORD;
        const devEmail =
          process.env.NODE_ENV !== "production"
            ? defaultEmail || "admin@mehkamluxe.com"
            : defaultEmail;
        const devPass =
          process.env.NODE_ENV !== "production"
            ? defaultPass || "ChangeMeNow123!"
            : defaultPass;
        if (devEmail && devPass && email === devEmail && password === devPass) {
          const count = await AdminUserModel.countDocuments();
          if (count === 0) {
            const passwordHash = await bcrypt.hash(devPass, 12);
            const created = await AdminUserModel.create({
              email: devEmail,
              passwordHash,
              name: "MEHKAM LUXE Admin",
              role: "admin",
            });
            userPayload = {
              sub: String(created._id),
              email: created.email,
              name: created.name,
              role: created.role,
            };
          }
        }
      }
    } else if (process.env.NODE_ENV !== "production") {
      const defaultEmail = (
        process.env.ADMIN_DEFAULT_EMAIL || "admin@mehkamluxe.com"
      ).toLowerCase();
      const defaultPass =
        process.env.ADMIN_DEFAULT_PASSWORD || "ChangeMeNow123!";
      if (email === defaultEmail && password === defaultPass) {
        userPayload = {
          sub: "dev-admin",
          email: defaultEmail,
          name: "MEHKAM LUXE Admin",
          role: "admin",
        };
      }
    } else {
      return NextResponse.json(
        { error: "Database connection unavailable." },
        { status: 503 }
      );
    }

    if (!userPayload) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await signAdminToken(userPayload);
    const response = NextResponse.json({ ok: true, user: userPayload });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
