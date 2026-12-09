import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { connectDB } from "@/lib/db";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { EnquiryModel } from "@/models/Enquiry";
import { GalleryItemModel } from "@/models/GalleryItem";
import { FragranceModel } from "@/models/Fragrance";
import { ServiceModel } from "@/models/Service";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const conn = await connectDB();
  const cloudinaryReady = isCloudinaryConfigured();

  let counts = {
    enquiries: 0,
    newEnquiries: 0,
    gallery: 0,
    fragrances: 0,
    services: 0,
  };

  if (conn) {
    const [enquiries, newEnquiries, gallery, fragrances, services] =
      await Promise.all([
        EnquiryModel.countDocuments(),
        EnquiryModel.countDocuments({ status: "new" }),
        GalleryItemModel.countDocuments(),
        FragranceModel.countDocuments(),
        ServiceModel.countDocuments(),
      ]);
    counts = { enquiries, newEnquiries, gallery, fragrances, services };
  }

  return (
    <AdminShell title="Dashboard Overview">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="border border-gold/40 bg-ivory/60 p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
              MongoDB Database
            </p>
            <p className="mt-1 text-sm font-medium text-royal">
              {conn ? "Connected" : "Not Connected (.env.local)"}
            </p>
          </div>
          <span
            className={`h-3 w-3 rounded-full ${
              conn ? "bg-emerald-600" : "bg-amber-500"
            }`}
          />
        </div>

        <div className="border border-gold/40 bg-ivory/60 p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
              Cloudinary Media CDN
            </p>
            <p className="mt-1 text-sm font-medium text-royal">
              {cloudinaryReady
                ? "Configured & Ready"
                : "Not Configured (.env.local)"}
            </p>
          </div>
          <span
            className={`h-3 w-3 rounded-full ${
              cloudinaryReady ? "bg-emerald-600" : "bg-amber-500"
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/enquiries" className="jharokha-card p-6 block">
          <p className="eyebrow">Total Enquiries</p>
          <p className="mt-2 font-display text-4xl text-royal">
            {counts.enquiries}
          </p>
          <p className="mt-2 text-xs text-charcoal/70">
            {counts.newEnquiries} new awaiting response
          </p>
        </Link>

        <Link href="/gallery" className="jharokha-card p-6 block">
          <p className="eyebrow">Gallery Items</p>
          <p className="mt-2 font-display text-4xl text-royal">
            {counts.gallery}
          </p>
          <p className="mt-2 text-xs text-charcoal/70">
            Photos & videos on Cloudinary
          </p>
        </Link>

        <Link href="/fragrances" className="jharokha-card p-6 block">
          <p className="eyebrow">Fragrance Profiles</p>
          <p className="mt-2 font-display text-4xl text-royal">
            {counts.fragrances}
          </p>
          <p className="mt-2 text-xs text-charcoal/70">
            Across 5 scent families
          </p>
        </Link>

        <Link href="/services" className="jharokha-card p-6 block">
          <p className="eyebrow">Active Services</p>
          <p className="mt-2 font-display text-4xl text-royal">
            {counts.services}
          </p>
          <p className="mt-2 text-xs text-charcoal/70">
            Weddings, corporate, festivals & private
          </p>
        </Link>
      </div>
    </AdminShell>
  );
}
