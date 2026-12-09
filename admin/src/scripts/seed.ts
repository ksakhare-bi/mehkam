import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB } from "../lib/db";
import {
  DEFAULT_EXPERIENCES,
  DEFAULT_FRAGRANCES,
  DEFAULT_GALLERY,
  DEFAULT_SERVICES,
  DEFAULT_SITE_CONTACT,
} from "../lib/defaults";
import { ServiceModel } from "../models/Service";
import { ExperienceModel } from "../models/Experience";
import { FragranceModel } from "../models/Fragrance";
import { GalleryItemModel } from "../models/GalleryItem";
import { SiteSettingsModel } from "../models/SiteSettings";
import { AdminUserModel } from "../models/AdminUser";

async function seed() {
  const conn = await connectDB();
  if (!conn) {
    console.error("MONGODB_URI is not set or unreachable. Check backend/.env");
    process.exit(1);
  }

  console.log("Seeding MEHKAM LUXE MongoDB database...");

  await SiteSettingsModel.findOneAndUpdate(
    { key: "primary" },
    { key: "primary", ...DEFAULT_SITE_CONTACT },
    { upsert: true }
  );

  for (let i = 0; i < DEFAULT_SERVICES.length; i++) {
    const s = DEFAULT_SERVICES[i];
    await ServiceModel.findOneAndUpdate(
      { slug: s.slug },
      { ...s, order: i + 1, isActive: true },
      { upsert: true }
    );
  }

  for (let i = 0; i < DEFAULT_EXPERIENCES.length; i++) {
    const e = DEFAULT_EXPERIENCES[i];
    await ExperienceModel.findOneAndUpdate(
      { slug: e.slug },
      { ...e, order: i + 1, isActive: true },
      { upsert: true }
    );
  }

  for (let i = 0; i < DEFAULT_FRAGRANCES.length; i++) {
    const f = DEFAULT_FRAGRANCES[i];
    await FragranceModel.findOneAndUpdate(
      { slug: f.slug },
      { ...f, order: i + 1 },
      { upsert: true }
    );
  }

  for (let i = 0; i < DEFAULT_GALLERY.length; i++) {
    const g = DEFAULT_GALLERY[i];
    await GalleryItemModel.findOneAndUpdate(
      { title: g.title },
      {
        title: g.title,
        category: g.category,
        mediaType: g.mediaType,
        mediaUrl: g.mediaUrl,
        thumbnailUrl: g.thumbnailUrl,
        caption: g.caption,
        location: g.location,
        isInstagramFeatured: g.isInstagramFeatured,
        order: i + 1,
      },
      { upsert: true }
    );
  }

  const adminEmail = (
    process.env.ADMIN_DEFAULT_EMAIL || "admin@mehkamluxe.com"
  ).toLowerCase();
  const adminPassword =
    process.env.ADMIN_DEFAULT_PASSWORD || "ChangeMeNow123!";
  const existingAdmin = await AdminUserModel.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await AdminUserModel.create({
      email: adminEmail,
      passwordHash,
      name: "MEHKAM LUXE Admin",
      role: "admin",
    });
    console.log(`Created admin user: ${adminEmail}`);
  }

  console.log("Seed completed.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
