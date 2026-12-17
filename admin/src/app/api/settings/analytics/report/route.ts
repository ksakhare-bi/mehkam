import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { AnalyticsSettingsModel } from "@/models/AnalyticsSettings";

function getEncryptionKey(): Buffer {
  const secret =
    process.env.ANALYTICS_ENCRYPTION_KEY ||
    process.env.AUTH_SECRET ||
    "dev-fallback-secret-change-in-production-32chars";
  return crypto.createHash("sha256").update(secret).digest();
}

function decryptPem(packed: string): string {
  const [ivB64, tagB64, dataB4] = packed.split(":");
  if (!ivB64 || !tagB64 || !dataB4) {
    throw new Error("Invalid encrypted private key format.");
  }
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    Buffer.from(ivB64, "base64")
  );
  decipher.setAuthTag(Buffer.from(tagB64, "base64"));
  const plain = Buffer.concat([
    decipher.update(Buffer.from(dataB4, "base64")),
    decipher.final(),
  ]);
  return plain.toString("utf8");
}

function base64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function fetchGoogleAccessToken(
  clientEmail: string,
  privateKeyPem: string
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/analytics.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );

  const normalizedKey = privateKeyPem.replace(/\\n/g, "\n");
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const signature = base64Url(signer.sign(normalizedKey));
  const assertion = `${header}.${claim}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  const tokenJson = (await tokenRes.json()) as {
    access_token?: string;
    error_description?: string;
    error?: string;
  };
  if (!tokenRes.ok || !tokenJson.access_token) {
    throw new Error(
      tokenJson.error_description ||
        tokenJson.error ||
        "Failed to authenticate with Google Analytics"
    );
  }
  return tokenJson.access_token;
}

type Ga4Row = {
  dimensionValues?: Array<{ value?: string }>;
  metricValues?: Array<{ value?: string }>;
};

async function runGaReport(
  base: string,
  headers: Record<string, string>,
  body: Record<string, unknown>
): Promise<Ga4Row[]> {
  const res = await fetch(`${base}:runReport`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  if (!res.ok) return [];
  const json = (await res.json()) as { rows?: Ga4Row[] };
  return json.rows || [];
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const rawDays = Number(url.searchParams.get("days") || "30");
  const days = [7, 30, 90].includes(rawDays) ? rawDays : 30;

  const emptyPayload = {
    configured: false,
    days,
    realtimeActiveUsers: 0,
    summary: {
      activeUsers: 0,
      newUsers: 0,
      sessions: 0,
      engagedSessions: 0,
      screenPageViews: 0,
      engagementRate: 0,
      averageSessionDuration: 0,
      bounceRate: 0,
      conversions: 0,
    },
    topPages: [],
    trafficSources: [],
    devices: [],
    countries: [],
    events: [],
    dailyTrend: [],
  };

  const conn = await connectDB();
  if (!conn) return NextResponse.json(emptyPayload);

  const doc = (await AnalyticsSettingsModel.findOne({
    key: "primary",
  }).lean()) as {
    propertyId?: string;
    clientEmail?: string;
    encryptedPrivateKey?: string;
  } | null;

  if (!doc?.propertyId || !doc.clientEmail || !doc.encryptedPrivateKey) {
    return NextResponse.json(emptyPayload);
  }

  try {
    const privateKey = decryptPem(doc.encryptedPrivateKey);
    const accessToken = await fetchGoogleAccessToken(doc.clientEmail, privateKey);
    const base = `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(doc.propertyId)}`;
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    const dateRanges = [{ startDate: `${days}daysAgo`, endDate: "today" }];

    const [
      summaryRes,
      pagesRows,
      sourcesRows,
      devicesRows,
      countriesRows,
      eventsRows,
      dailyRows,
      realtimeRes,
    ] = await Promise.all([
      fetch(`${base}:runReport`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          dateRanges,
          metrics: [
            { name: "activeUsers" },
            { name: "newUsers" },
            { name: "sessions" },
            { name: "engagedSessions" },
            { name: "screenPageViews" },
            { name: "engagementRate" },
            { name: "averageSessionDuration" },
            { name: "bounceRate" },
            { name: "conversions" },
          ],
        }),
      }),
      runGaReport(base, headers, {
        dateRanges,
        dimensions: [{ name: "pagePath" }],
        metrics: [
          { name: "screenPageViews" },
          { name: "activeUsers" },
          { name: "averageSessionDuration" },
        ],
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        limit: 10,
      }),
      runGaReport(base, headers, {
        dateRanges,
        dimensions: [{ name: "sessionDefaultChannelGroup" }],
        metrics: [{ name: "sessions" }, { name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
        limit: 8,
      }),
      runGaReport(base, headers, {
        dateRanges,
        dimensions: [{ name: "deviceCategory" }],
        metrics: [{ name: "activeUsers" }, { name: "sessions" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 5,
      }),
      runGaReport(base, headers, {
        dateRanges,
        dimensions: [{ name: "country" }],
        metrics: [{ name: "activeUsers" }, { name: "sessions" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 8,
      }),
      runGaReport(base, headers, {
        dateRanges,
        dimensions: [{ name: "eventName" }],
        metrics: [{ name: "eventCount" }, { name: "totalUsers" }],
        orderBys: [{ metric: { metricName: "eventCount" }, desc: true }],
        limit: 10,
      }),
      runGaReport(base, headers, {
        dateRanges,
        dimensions: [{ name: "date" }],
        metrics: [
          { name: "activeUsers" },
          { name: "sessions" },
          { name: "screenPageViews" },
        ],
        orderBys: [{ dimension: { dimensionName: "date" }, desc: true }],
        limit: 14,
      }),
      fetch(`${base}:runRealtimeReport`, {
        method: "POST",
        headers,
        body: JSON.stringify({ metrics: [{ name: "activeUsers" }] }),
      }).catch(() => null),
    ]);

    if (!summaryRes.ok) {
      const errBody = (await summaryRes.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      return NextResponse.json(
        {
          error:
            errBody.error?.message ||
            "Google Analytics Data API request failed.",
        },
        { status: 502 }
      );
    }

    const summaryJson = (await summaryRes.json()) as { rows?: Ga4Row[] };
    const vals = summaryJson.rows?.[0]?.metricValues || [];
    const summary = {
      activeUsers: Number(vals[0]?.value || 0),
      newUsers: Number(vals[1]?.value || 0),
      sessions: Number(vals[2]?.value || 0),
      engagedSessions: Number(vals[3]?.value || 0),
      screenPageViews: Number(vals[4]?.value || 0),
      engagementRate: Number(vals[5]?.value || 0),
      averageSessionDuration: Number(vals[6]?.value || 0),
      bounceRate: Number(vals[7]?.value || 0),
      conversions: Number(vals[8]?.value || 0),
    };

    const topPages = pagesRows.map((row) => ({
      path: row.dimensionValues?.[0]?.value || "/",
      views: Number(row.metricValues?.[0]?.value || 0),
      activeUsers: Number(row.metricValues?.[1]?.value || 0),
      avgDuration: Number(row.metricValues?.[2]?.value || 0),
    }));

    const trafficSources = sourcesRows.map((row) => ({
      channel: row.dimensionValues?.[0]?.value || "Direct",
      sessions: Number(row.metricValues?.[0]?.value || 0),
      activeUsers: Number(row.metricValues?.[1]?.value || 0),
    }));

    const devices = devicesRows.map((row) => ({
      device: row.dimensionValues?.[0]?.value || "unknown",
      activeUsers: Number(row.metricValues?.[0]?.value || 0),
      sessions: Number(row.metricValues?.[1]?.value || 0),
    }));

    const countries = countriesRows.map((row) => ({
      country: row.dimensionValues?.[0]?.value || "Unknown",
      activeUsers: Number(row.metricValues?.[0]?.value || 0),
      sessions: Number(row.metricValues?.[1]?.value || 0),
    }));

    const events = eventsRows.map((row) => ({
      name: row.dimensionValues?.[0]?.value || "event",
      count: Number(row.metricValues?.[0]?.value || 0),
      users: Number(row.metricValues?.[1]?.value || 0),
    }));

    const dailyTrend = dailyRows.map((row) => {
      const raw = row.dimensionValues?.[0]?.value || "";
      const formatted =
        raw.length === 8
          ? `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`
          : raw;
      return {
        date: formatted,
        activeUsers: Number(row.metricValues?.[0]?.value || 0),
        sessions: Number(row.metricValues?.[1]?.value || 0),
        views: Number(row.metricValues?.[2]?.value || 0),
      };
    });

    let realtimeActiveUsers = 0;
    if (realtimeRes && realtimeRes.ok) {
      const rtJson = (await realtimeRes.json()) as { rows?: Ga4Row[] };
      realtimeActiveUsers = Number(
        rtJson.rows?.[0]?.metricValues?.[0]?.value || 0
      );
    }

    return NextResponse.json({
      configured: true,
      days,
      realtimeActiveUsers,
      summary,
      topPages,
      trafficSources,
      devices,
      countries,
      events,
      dailyTrend,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to query Google Analytics Data API.",
      },
      { status: 500 }
    );
  }
}
