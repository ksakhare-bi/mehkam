import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import {
  DEFAULT_SEO_PAGES,
  type SeoPageItem,
  type SeoPageKey,
} from "@/lib/defaults";
import { SeoPageModel } from "@/models/SeoPage";

function mergePages(docs: Array<Partial<SeoPageItem>>): SeoPageItem[] {
  const byKey = new Map(docs.map((d) => [d.pageKey, d]));
  return DEFAULT_SEO_PAGES.map((def) => {
    const saved = byKey.get(def.pageKey);
    if (!saved) return def;
    return {
      pageKey: def.pageKey,
      pageName: def.pageName,
      path: def.path,
      title: saved.title || def.title,
      description: saved.description || def.description,
      ogTitle: saved.ogTitle || def.ogTitle,
      ogDescription: saved.ogDescription || def.ogDescription,
      ogImage: saved.ogImage || def.ogImage,
      keywords: Array.isArray(saved.keywords) ? saved.keywords : def.keywords,
    };
  });
}

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      pages: DEFAULT_SEO_PAGES,
      dbConnected: false,
    });
  }
  const docs = await SeoPageModel.find().lean();
  return NextResponse.json({
    pages: mergePages(docs as Array<Partial<SeoPageItem>>),
    dbConnected: true,
  });
}

export async function PUT(request: Request) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "MongoDB is not connected." },
      { status: 503 }
    );
  }
  const body = await request.json();
  const pageKey = body.pageKey as SeoPageKey;
  const def = DEFAULT_SEO_PAGES.find((p) => p.pageKey === pageKey);
  if (!def) {
    return NextResponse.json({ error: "Invalid pageKey." }, { status: 400 });
  }

  const keywords = Array.isArray(body.keywords)
    ? body.keywords.map((k: unknown) => String(k).trim()).filter(Boolean)
    : [];

  const updated = await SeoPageModel.findOneAndUpdate(
    { pageKey },
    {
      pageKey,
      pageName: def.pageName,
      path: def.path,
      title: String(body.title ?? def.title).trim(),
      description: String(body.description ?? def.description).trim(),
      ogTitle: String(body.ogTitle ?? def.ogTitle).trim(),
      ogDescription: String(body.ogDescription ?? def.ogDescription).trim(),
      ogImage: String(body.ogImage ?? def.ogImage).trim(),
      keywords,
    },
    { upsert: true, new: true }
  ).lean();

  return NextResponse.json({ page: mergePages([updated as Partial<SeoPageItem>]).find((p) => p.pageKey === pageKey) });
}

export async function POST(request: Request) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "MongoDB is not connected." },
      { status: 503 }
    );
  }
  const body = await request.json();
  const pageKey = body.pageKey as SeoPageKey;
  const def = DEFAULT_SEO_PAGES.find((p) => p.pageKey === pageKey);
  if (!def) {
    return NextResponse.json({ error: "Invalid pageKey." }, { status: 400 });
  }

  await SeoPageModel.deleteOne({ pageKey });
  return NextResponse.json({ page: def });
}
