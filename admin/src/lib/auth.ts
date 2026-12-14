import { SignJWT, jwtVerify } from "jose";

export const ADMIN_COOKIE_NAME = "mehkam_admin_session";

function getJwtSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("AUTH_SECRET environment variable must be set in production.");
    }
    return new TextEncoder().encode(
      "dev-fallback-secret-change-in-production-32chars"
    );
  }
  return new TextEncoder().encode(secret);
}

export interface AdminTokenPayload {
  sub: string;
  email: string;
  name: string;
  role: string;
}

export async function signAdminToken(
  payload: AdminTokenPayload
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return {
      sub: String(payload.sub || ""),
      email: String(payload.email || ""),
      name: String(payload.name || "Admin"),
      role: String(payload.role || "admin"),
    };
  } catch {
    return null;
  }
}
