import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ADMIN_DIR = path.resolve(__dirname, "..");
const ROOT_DIR = path.resolve(ADMIN_DIR, "..");
const FRONTEND_DIR = path.join(ROOT_DIR, "frontend");
const IMAGES_DIR = path.join(FRONTEND_DIR, "public", "images");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(ADMIN_DIR, ".env.local"));

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const API_KEY = process.env.CLOUDINARY_API_KEY;
const API_SECRET = process.env.CLOUDINARY_API_SECRET;
const MONGODB_URI = process.env.MONGODB_URI;

if (!CLOUD_NAME || !API_KEY || !API_SECRET) {
  console.error("Missing CLOUDINARY_* variables in admin/.env.local");
  process.exit(1);
}

// Only media files actively used on the frontend website
const USED_MEDIA = [
  // Services
  { file: "service-wedding-mandap.jpg", folder: "mehkam-luxe/services", type: "image" },
  { file: "corporate-event.jpg", folder: "mehkam-luxe/services", type: "image" },
  { file: "festivals-gala.jpg", folder: "mehkam-luxe/services", type: "image" },
  { file: "celebration-menu.jpg", folder: "mehkam-luxe/services", type: "image" },

  // Experiences
  { file: "wedding-entrance.jpg", folder: "mehkam-luxe/experiences", type: "image" },
  { file: "pexels-antonio-lorenzana-bermejo-353570724-18090414.jpg", folder: "mehkam-luxe/experiences", type: "image" },
  { file: "experience-festival-special.jpg", folder: "mehkam-luxe/experiences", type: "image" },
  { file: "about-fragrance-stilllife.jpg", folder: "mehkam-luxe/experiences", type: "image" },

  // Fragrances
  { file: "fragrance-floral.jpg", folder: "mehkam-luxe/fragrances", type: "image" },
  { file: "fragrance-woody.jpg", folder: "mehkam-luxe/fragrances", type: "image" },
  { file: "fragrance-oriental.jpg", folder: "mehkam-luxe/fragrances", type: "image" },
  { file: "fragrance-fresh.jpg", folder: "mehkam-luxe/fragrances", type: "image" },
  { file: "fragrance-sweet.jpg", folder: "mehkam-luxe/fragrances", type: "image" },

  // Gallery
  { file: "pexels-jonathanborba-12031176.jpg", folder: "mehkam-luxe/gallery", type: "image" },
  { file: "pexels-reiez-35042459.jpg", folder: "mehkam-luxe/gallery", type: "image" },
  { file: "pexels-quang-nguyen-vinh-222549-13760395.jpg", folder: "mehkam-luxe/gallery", type: "image" },

  // Home Showcase & Brand
  { file: "essence-mehkam.jpg", folder: "mehkam-luxe/brand", type: "image" },
  { file: "wedding-entrances-2.jpg", folder: "mehkam-luxe/home", type: "image" },
  { file: "corporate-event-1.png", folder: "mehkam-luxe/home", type: "image" },
  { file: "festivals-celebrations.png", folder: "mehkam-luxe/home", type: "image" },
  { file: "private-parties.png", folder: "mehkam-luxe/home", type: "image" },
  { file: "wedding-moment-4.jpg", folder: "mehkam-luxe/home", type: "image" },

  // Heroes (Desktop, Mobile & Video)
  { file: "hero-video.mp4", folder: "mehkam-luxe/heroes", type: "video" },
  { file: "home-hero.png", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "service-private.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-about-us.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-about-us-mobile.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-our-services.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-our-services-mobile.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-fragrance-experiences.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-fragrance-experiences-mobile.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-why-choose-us.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-why-choose-us-mobile.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-contact-us.jpg", folder: "mehkam-luxe/heroes", type: "image" },
  { file: "hero-contact-us-mobile.jpg", folder: "mehkam-luxe/heroes", type: "image" },
];

async function uploadToCloudinary({ file, folder, type }) {
  const filePath = path.join(IMAGES_DIR, file);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing local file: ${filePath}`);
  }

  const publicId = path.parse(file).name;
  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = [
    `folder=${folder}`,
    `overwrite=true`,
    `public_id=${publicId}`,
    `timestamp=${timestamp}`,
  ].join("&");

  const signature = crypto
    .createHash("sha1")
    .update(`${paramsToSign}${API_SECRET}`)
    .digest("hex");

  const buffer = fs.readFileSync(filePath);
  const mime =
    type === "video"
      ? "video/mp4"
      : file.endsWith(".png")
      ? "image/png"
      : "image/jpeg";

  const form = new FormData();
  form.append("file", new Blob([buffer], { type: mime }), file);
  form.append("api_key", API_KEY);
  form.append("timestamp", String(timestamp));
  form.append("signature", signature);
  form.append("folder", folder);
  form.append("public_id", publicId);
  form.append("overwrite", "true");

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${type}/upload`;
  const res = await fetch(endpoint, { method: "POST", body: form });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(
      `Cloudinary upload failed for ${file}: ${data?.error?.message || res.status}`
    );
  }
  return {
    localPath: `/images/${file}`,
    url: data.secure_url,
    publicId: data.public_id,
  };
}

async function main() {
  const dbOnly = process.argv.includes("--db-only");
  const adminManifestPath = path.join(ADMIN_DIR, "src", "lib", "cloudinary-media.json");
  const frontendManifestPath = path.join(FRONTEND_DIR, "src", "lib", "cloudinary-media.json");

  let manifest = {};
  if (dbOnly && fs.existsSync(adminManifestPath)) {
    manifest = JSON.parse(fs.readFileSync(adminManifestPath, "utf8"));
    console.log("Loaded existing cloudinary-media.json (--db-only).");
  } else {
    console.log(`Uploading ${USED_MEDIA.length} used media assets to Cloudinary (${CLOUD_NAME})...`);
    for (const item of USED_MEDIA) {
      process.stdout.write(`  -> ${item.file} (${item.type}) ... `);
      const uploaded = await uploadToCloudinary(item);
      manifest[uploaded.localPath] = {
        url: uploaded.url,
        publicId: uploaded.publicId,
      };
      console.log("OK");
    }
    fs.writeFileSync(adminManifestPath, JSON.stringify(manifest, null, 2));
    fs.writeFileSync(frontendManifestPath, JSON.stringify(manifest, null, 2));
    console.log("Saved cloudinary-media.json to admin and frontend.");
  }

  if (!MONGODB_URI) {
    console.log("MONGODB_URI not set; skipping database sync.");
    return;
  }

  console.log("Syncing MongoDB collections with Cloudinary URLs...");
  await mongoose.connect(MONGODB_URI, { bufferCommands: false });

  const urlFor = (localPath) => manifest[localPath]?.url || localPath;
  const pidFor = (localPath) => manifest[localPath]?.publicId || "";

  const ServiceSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
  const ExperienceSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
  const FragranceSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
  const GallerySchema = new mongoose.Schema({}, { strict: false, timestamps: true });
  const SettingsSchema = new mongoose.Schema({}, { strict: false, timestamps: true });

  const Service = mongoose.models.Service || mongoose.model("Service", ServiceSchema);
  const Experience = mongoose.models.Experience || mongoose.model("Experience", ExperienceSchema);
  const Fragrance = mongoose.models.Fragrance || mongoose.model("Fragrance", FragranceSchema);
  const GalleryItem = mongoose.models.GalleryItem || mongoose.model("GalleryItem", GallerySchema);
  const SiteSettings = mongoose.models.SiteSettings || mongoose.model("SiteSettings", SettingsSchema);

  const servicesSeed = [
    {
      slug: "weddings",
      numberLabel: "SERVICE 01",
      title: "Wedding Fragrance Experiences",
      shortDescription:
        "Bespoke atmospheric scenting for royal wedding ceremonies, mandaps, receptions, and multi-day celebrations.",
      fullDescription:
        "Create unforgettable fragrance atmospheres across every chapter of a wedding, from the welcoming warmth of the baraat and floral richness of the pheras to the regal elegance of the evening reception. Each celebration is thoughtfully paired with fragrances that complement your decor, season, and venue architecture.",
      highlights: [
        "Welcome & Entrance Scenting",
        "Mandap & Ceremony Atmospheres",
        "Sangeet & Reception Experiences",
        "Discreet Venue-Wide Diffusion",
      ],
      local: "/images/service-wedding-mandap.jpg",
      order: 1,
    },
    {
      slug: "corporate",
      numberLabel: "SERVICE 02",
      title: "Corporate Events",
      shortDescription:
        "Refined scent environments for conferences, luxury product launches, exhibitions, and executive gatherings.",
      fullDescription:
        "Elevate brand perception and guest comfort at conferences, flagship launches, gallery previews, and gala dinners. Our corporate fragrance experiences are calibrated to feel crisp, inviting, and memorable without ever overpowering conversation.",
      highlights: [
        "Luxury Product Launches",
        "Conferences & Executive Summits",
        "Exhibitions & Brand Pavilions",
        "Gala Dinners & Award Evenings",
      ],
      local: "/images/corporate-event.jpg",
      order: 2,
    },
    {
      slug: "festivals",
      numberLabel: "SERVICE 03",
      title: "Festivals & Celebrations",
      shortDescription:
        "Evocative festive fragrance experiences for Diwali soirées, cultural gatherings, and heritage celebrations.",
      fullDescription:
        "Honour Indian cultural traditions with rich, celebratory aromas crafted for festive evenings, palace courtyards, and community gatherings. Warm woods, sacred florals, and subtle spices evoke timeless hospitality from the moment guests arrive.",
      highlights: [
        "Diwali & Festive Soirées",
        "Cultural & Heritage Gatherings",
        "Courtyard & Mandap Celebrations",
        "Curated Traditional Scent Profiles",
      ],
      local: "/images/festivals-gala.jpg",
      order: 3,
    },
    {
      slug: "private",
      numberLabel: "SERVICE 04",
      title: "Private Parties",
      shortDescription:
        "Personalised fragrance atmospheres for milestone birthdays, anniversaries, and intimate residence soirées.",
      fullDescription:
        "Transform private residences, garden lawns, and boutique venues into deeply personal sensory spaces. Whether hosting an intimate anniversary dinner or a milestone birthday celebration, every note is selected to reflect your personal taste.",
      highlights: [
        "Milestone Birthdays & Anniversaries",
        "Intimate Residence Soirées",
        "Bespoke Host Scent Consultation",
        "Seamless & Quiet Setup",
      ],
      local: "/images/celebration-menu.jpg",
      order: 4,
    },
  ];

  for (const s of servicesSeed) {
    const { local, ...rest } = s;
    await Service.findOneAndUpdate(
      { slug: s.slug },
      { ...rest, imageUrl: urlFor(local), cloudinaryPublicId: pidFor(local), isActive: true },
      { upsert: true }
    );
  }

  const experiencesSeed = [
    {
      slug: "wedding-venue",
      title: "Wedding Venue Fragrance Experiences",
      description:
        "Harmonious fragrance layering across palace courtyards, heritage halls, and outdoor mandaps so the entire celebration carries a cohesive royal signature.",
      suitableEvents: ["Palace Weddings", "Heritage Havelis", "Destination Resorts"],
      selectionApproach:
        "Matched to floral decor, time of day, and open-air or indoor airflow.",
      local: "/images/service-wedding-mandap.jpg",
      order: 1,
    },
    {
      slug: "wedding-entrance",
      title: "Wedding Entrance & Welcome Experiences",
      description:
        "Set the emotional tone from the very first step. Guests are greeted by a delicate, welcoming veil of Indian florals and warm woods at arrival foyers.",
      suitableEvents: ["Baraat Welcome", "Mehendi Entryways", "VIP Arrival Lounges"],
      selectionApproach:
        "Bright, uplifting top notes paired with gracious traditional warmth.",
      local: "/images/wedding-entrance.jpg",
      order: 2,
    },
    {
      slug: "reception-celebration",
      title: "Reception & Celebration Fragrance Experiences",
      description:
        "Sophisticated evening compositions that transition effortlessly from cocktail hour to candlelit dining and late-night celebration.",
      suitableEvents: ["Wedding Receptions", "Sangeet Nights", "Cocktail Galas"],
      selectionApproach:
        "Deep amber, rose, and sandalwood accords suited for evening glamour.",
      local: "/images/pexels-antonio-lorenzana-bermejo-353570724-18090414.jpg",
      order: 3,
    },
    {
      slug: "corporate-venue",
      title: "Corporate Venue Fragrance Experiences",
      description:
        "Understated, contemporary scent atmospheres designed to enhance brand identity, guest focus, and hospitality in professional environments.",
      suitableEvents: ["Product Launches", "Conferences", "Luxury Exhibitions"],
      selectionApproach: "Clean citrus, green tea, and refined cedarwood profiles.",
      local: "/images/corporate-event.jpg",
      order: 4,
    },
    {
      slug: "festival-special",
      title: "Festival & Special Occasion Experiences",
      description:
        "Celebratory atmospheres infused with timeless Indian heritage to create warmth, reverence, and joy for cultural and festive gatherings.",
      suitableEvents: ["Diwali Galas", "Cultural Evenings", "Housewarmings"],
      selectionApproach: "Rich saffron, mogra, oud, and warm spice harmonies.",
      local: "/images/experience-festival-special.jpg",
      order: 5,
    },
    {
      slug: "personalised",
      title: "Personalised Fragrance Experiences",
      description:
        "One-on-one fragrance curation tailored to your story, guest mood, and venue character to turn personal milestones into lasting sensory memories.",
      suitableEvents: ["Anniversaries", "Milestone Birthdays", "Private Dinners"],
      selectionApproach:
        "Bespoke consultation to pair your preferred scent family with the space.",
      local: "/images/about-fragrance-stilllife.jpg",
      order: 6,
    },
  ];

  for (const e of experiencesSeed) {
    const { local, ...rest } = e;
    await Experience.findOneAndUpdate(
      { slug: e.slug },
      { ...rest, imageUrl: urlFor(local), cloudinaryPublicId: pidFor(local), isActive: true },
      { upsert: true }
    );
  }

  const fragrancesSeed = [
    {
      slug: "floral",
      name: "Floral",
      family: "Floral",
      scentProfile:
        "Romantic, welcoming, and luminous, making it ideal for wedding entrances, mandaps, and daytime celebrations.",
      topNotes: "Rose",
      middleNotes: "Mogra",
      baseNotes: "Lavender",
      eventApplications: ["Mandaps & Welcome Foyers"],
      local: "/images/fragrance-floral.jpg",
      order: 1,
    },
    {
      slug: "woody",
      name: "Woody",
      family: "Woody",
      scentProfile:
        "Grounding, regal warmth suited for heritage halls, executive lounges, and intimate dinners.",
      topNotes: "Sandalwood",
      middleNotes: "Cedarwood",
      baseNotes: "",
      eventApplications: ["Heritage Halls & Lounges"],
      local: "/images/fragrance-woody.jpg",
      order: 2,
    },
    {
      slug: "oriental",
      name: "Oriental",
      family: "Oriental",
      scentProfile:
        "Opulent evening depth crafted for grand receptions, sangeet nights, and festive galas.",
      topNotes: "Oud",
      middleNotes: "Amber",
      baseNotes: "Musk",
      eventApplications: ["Receptions & Festive Galas"],
      local: "/images/fragrance-oriental.jpg",
      order: 3,
    },
    {
      slug: "fresh",
      name: "Fresh",
      family: "Fresh",
      scentProfile:
        "Crisp, uplifting clarity designed for corporate summits, brand launches, and modern spaces.",
      topNotes: "Citrus",
      middleNotes: "Green Tea",
      baseNotes: "Aquatic",
      eventApplications: ["Corporate Summits & Launches"],
      local: "/images/fragrance-fresh.jpg",
      order: 4,
    },
    {
      slug: "sweet",
      name: "Sweet",
      family: "Sweet",
      scentProfile:
        "Inviting celebratory warmth for milestone soirées and winter courtyard gatherings.",
      topNotes: "Vanilla",
      middleNotes: "Caramel",
      baseNotes: "Hot Spices",
      eventApplications: ["Private Soirées & Dinners"],
      local: "/images/fragrance-sweet.jpg",
      order: 5,
    },
  ];

  await Fragrance.deleteMany({
    slug: {
      $in: [
        "shahi-gulab-mogra",
        "royal-mysore-sandalwood",
        "darbar-oud-amber",
        "verandah-citrus-green-tea",
        "kesar-vanilla-warm-spices",
      ],
    },
  });

  for (const f of fragrancesSeed) {
    const { local, ...rest } = f;
    await Fragrance.findOneAndUpdate(
      { slug: f.slug },
      { ...rest, imageUrl: urlFor(local), cloudinaryPublicId: pidFor(local), isFeatured: true },
      { upsert: true }
    );
  }

  const gallerySeed = [
    {
      title: "Palace Courtyard Mandap",
      category: "Weddings",
      mediaType: "image",
      local: "/images/pexels-jonathanborba-12031176.jpg",
      caption: "Layered floral & sandalwood atmosphere for a dusk palace ceremony.",
      location: "Udaipur (Illustrative Showcase)",
      isInstagramFeatured: true,
      order: 1,
    },
    {
      title: "Royal Reception Ballroom",
      category: "Weddings",
      mediaType: "image",
      local: "/images/pexels-jonathanborba-12031176.jpg",
      caption: "Warm amber & rose diffusion curated for an evening reception.",
      location: "Jaipur (Illustrative Showcase)",
      isInstagramFeatured: true,
      order: 2,
    },
    {
      title: "Executive Brand Launch",
      category: "Corporate Events",
      mediaType: "image",
      local: "/images/pexels-reiez-35042459.jpg",
      caption: "Crisp citrus & green tea welcome atmosphere for a luxury showcase.",
      location: "Mumbai (Illustrative Showcase)",
      isInstagramFeatured: true,
      order: 3,
    },
    {
      title: "Diwali Heritage Soirée",
      category: "Festivals",
      mediaType: "image",
      local: "/images/pexels-quang-nguyen-vinh-222549-13760395.jpg",
      caption: "Sacred mogra, saffron, and oud harmonies for festive evenings.",
      location: "Delhi NCR (Illustrative Showcase)",
      isInstagramFeatured: true,
      order: 4,
    },
    {
      title: "Intimate Garden Anniversary",
      category: "Private Celebrations",
      mediaType: "image",
      local: "/images/pexels-antonio-lorenzana-bermejo-353570724-18090414.jpg",
      caption: "Personalised vanilla & white floral notes for a private dinner.",
      location: "Goa (Illustrative Showcase)",
      isInstagramFeatured: false,
      order: 5,
    },
    {
      title: "Discreet Architectural Diffusion",
      category: "Fragrance Installations",
      mediaType: "image",
      local: "/images/about-fragrance-stilllife.jpg",
      caption: "Seamless, concealed placement preserving every visual detail.",
      location: "Jodhpur (Illustrative Showcase)",
      isInstagramFeatured: false,
      order: 6,
    },
  ];

  for (const g of gallerySeed) {
    const { local, ...rest } = g;
    await GalleryItem.findOneAndUpdate(
      { title: g.title },
      { ...rest, mediaUrl: urlFor(local), cloudinaryPublicId: pidFor(local) },
      { upsert: true }
    );
  }

  await SiteSettings.findOneAndUpdate(
    { key: "primary" },
    {
      $set: {
        heroVideoUrl: urlFor("/images/hero-video.mp4"),
        heroImageUrl: urlFor("/images/home-hero.png"),
        essenceImageUrl: urlFor("/images/essence-mehkam.jpg"),
        aboutHeroUrl: urlFor("/images/hero-about-us.jpg"),
        servicesHeroUrl: urlFor("/images/hero-our-services.jpg"),
        experiencesHeroUrl: urlFor("/images/hero-fragrance-experiences.jpg"),
        whyHeroUrl: urlFor("/images/hero-why-choose-us.jpg"),
        contactHeroUrl: urlFor("/images/hero-contact-us.jpg"),
      },
    },
    { upsert: true }
  );

  await mongoose.disconnect();
  console.log("MongoDB sync complete!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
