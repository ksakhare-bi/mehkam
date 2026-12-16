import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { connectDB } from "@/lib/db";
import { EnquiryModel } from "@/models/Enquiry";
import { FragranceModel } from "@/models/Fragrance";
import { ServiceModel } from "@/models/Service";
import { ExperienceModel } from "@/models/Experience";
import { GalleryVideoModel } from "@/models/GalleryVideo";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const conn = await connectDB();

  let counts = {
    enquiries: 0,
    newEnquiries: 0,
    fragrances: 0,
    services: 0,
    experiences: 0,
    videos: 0,
  };

  if (conn) {
    const [
      enquiries,
      newEnquiries,
      fragrances,
      services,
      experiences,
      videos,
    ] = await Promise.all([
      EnquiryModel.countDocuments(),
      EnquiryModel.countDocuments({ status: "new" }),
      FragranceModel.countDocuments(),
      ServiceModel.countDocuments(),
      ExperienceModel.countDocuments(),
      GalleryVideoModel.countDocuments(),
    ]);
    counts = {
      enquiries,
      newEnquiries,
      fragrances,
      services,
      experiences,
      videos,
    };
  }

  return (
    <AdminShell title="Dashboard Overview">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/enquiries" className="block group">
          <Card className="jharokha-card rounded-none h-full shadow-none">
            <CardHeader className="pb-2">
              <CardDescription className="eyebrow">
                Total Enquiries
              </CardDescription>
              <CardTitle className="font-display text-4xl text-royal">
                {counts.enquiries}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-charcoal/70">
              {counts.newEnquiries} new awaiting response
            </CardContent>
          </Card>
        </Link>

        <Link href="/fragrances" className="block group">
          <Card className="jharokha-card rounded-none h-full shadow-none">
            <CardHeader className="pb-2">
              <CardDescription className="eyebrow">
                Fragrance Profiles
              </CardDescription>
              <CardTitle className="font-display text-4xl text-royal">
                {counts.fragrances}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-charcoal/70">
              Across 5 scent families
            </CardContent>
          </Card>
        </Link>

        <Link href="/services" className="block group">
          <Card className="jharokha-card rounded-none h-full shadow-none">
            <CardHeader className="pb-2">
              <CardDescription className="eyebrow">
                Active Services
              </CardDescription>
              <CardTitle className="font-display text-4xl text-royal">
                {counts.services}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-charcoal/70">
              Weddings, corporate, private &amp; festivals
            </CardContent>
          </Card>
        </Link>

        <Link href="/experiences" className="block group">
          <Card className="jharokha-card rounded-none h-full shadow-none">
            <CardHeader className="pb-2">
              <CardDescription className="eyebrow">Experiences</CardDescription>
              <CardTitle className="font-display text-4xl text-royal">
                {counts.experiences}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-charcoal/70">
              Venue &amp; threshold scenting zones
            </CardContent>
          </Card>
        </Link>

        <Link href="/videos" className="block group">
          <Card className="jharokha-card rounded-none h-full shadow-none">
            <CardHeader className="pb-2">
              <CardDescription className="eyebrow">
                About Us Videos
              </CardDescription>
              <CardTitle className="font-display text-4xl text-royal">
                {counts.videos}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-charcoal/70">
              Moments Scented by MEHKAM LUXE
            </CardContent>
          </Card>
        </Link>
      </div>
    </AdminShell>
  );
}
