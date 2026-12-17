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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Link href="/enquiries" className="block group">
          <Card className="h-full transition-colors group-hover:border-foreground/30">
            <CardHeader className="pb-2">
              <CardDescription>Total Enquiries</CardDescription>
              <CardTitle className="text-3xl font-semibold tabular-nums">
                {counts.enquiries}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-muted-foreground">
              {counts.newEnquiries} new awaiting response
            </CardContent>
          </Card>
        </Link>

        <Link href="/fragrances" className="block group">
          <Card className="h-full transition-colors group-hover:border-foreground/30">
            <CardHeader className="pb-2">
              <CardDescription>Fragrance Profiles</CardDescription>
              <CardTitle className="text-3xl font-semibold tabular-nums">
                {counts.fragrances}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-muted-foreground">
              Across 5 scent families
            </CardContent>
          </Card>
        </Link>

        <Link href="/services" className="block group">
          <Card className="h-full transition-colors group-hover:border-foreground/30">
            <CardHeader className="pb-2">
              <CardDescription>Active Services</CardDescription>
              <CardTitle className="text-3xl font-semibold tabular-nums">
                {counts.services}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-muted-foreground">
              Weddings, corporate, private &amp; festivals
            </CardContent>
          </Card>
        </Link>

        <Link href="/experiences" className="block group">
          <Card className="h-full transition-colors group-hover:border-foreground/30">
            <CardHeader className="pb-2">
              <CardDescription>Experiences</CardDescription>
              <CardTitle className="text-3xl font-semibold tabular-nums">
                {counts.experiences}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-muted-foreground">
              Venue &amp; threshold scenting zones
            </CardContent>
          </Card>
        </Link>

        <Link href="/videos" className="block group">
          <Card className="h-full transition-colors group-hover:border-foreground/30">
            <CardHeader className="pb-2">
              <CardDescription>About Us Videos</CardDescription>
              <CardTitle className="text-3xl font-semibold tabular-nums">
                {counts.videos}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-muted-foreground">
              Moments Scented by MEHKAM LUXE
            </CardContent>
          </Card>
        </Link>
      </div>
    </AdminShell>
  );
}
