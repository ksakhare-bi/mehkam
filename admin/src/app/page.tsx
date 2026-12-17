import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Film,
  Flower2,
  Inbox,
  Mail,
  MapPin,
  Phone,
  Settings,
  TrendingUp,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { connectDB } from "@/lib/db";
import { EnquiryModel } from "@/models/Enquiry";
import { ExperienceModel } from "@/models/Experience";
import { FragranceModel } from "@/models/Fragrance";
import { GalleryVideoModel } from "@/models/GalleryVideo";
import { ServiceModel } from "@/models/Service";

export const dynamic = "force-dynamic";

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; barClass: string; dotClass: string }
> = {
  new: {
    label: "New",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-700",
    barClass: "bg-amber-500",
    dotClass: "bg-amber-500",
  },
  contacted: {
    label: "Contacted",
    badgeClass: "border-blue-200 bg-blue-50 text-blue-700",
    barClass: "bg-blue-500",
    dotClass: "bg-blue-500",
  },
  booked: {
    label: "Booked",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    barClass: "bg-emerald-500",
    dotClass: "bg-emerald-500",
  },
  archived: {
    label: "Archived",
    badgeClass: "border-slate-200 bg-slate-100 text-slate-600",
    barClass: "bg-slate-400",
    dotClass: "bg-slate-400",
  },
};

function formatShortDate(date: Date | string | undefined): string {
  if (!date) return "—";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default async function AdminOverviewPage() {
  const conn = await connectDB();

  let counts = {
    enquiries: 0,
    newEnquiries: 0,
    contactedEnquiries: 0,
    bookedEnquiries: 0,
    archivedEnquiries: 0,
    fragrances: 0,
    services: 0,
    experiences: 0,
    videos: 0,
  };

  let recentEnquiries: Array<{
    _id: string;
    fullName: string;
    email: string;
    mobile: string;
    eventType: string;
    eventDate?: string;
    eventLocation: string;
    serviceRequired: string;
    status: string;
    createdAt: Date;
  }> = [];

  if (conn) {
    const [
      enquiries,
      newEnquiries,
      contactedEnquiries,
      bookedEnquiries,
      archivedEnquiries,
      fragrances,
      services,
      experiences,
      videos,
      recent,
    ] = await Promise.all([
      EnquiryModel.countDocuments(),
      EnquiryModel.countDocuments({ status: "new" }),
      EnquiryModel.countDocuments({ status: "contacted" }),
      EnquiryModel.countDocuments({ status: "booked" }),
      EnquiryModel.countDocuments({ status: "archived" }),
      FragranceModel.countDocuments(),
      ServiceModel.countDocuments(),
      ExperienceModel.countDocuments(),
      GalleryVideoModel.countDocuments(),
      EnquiryModel.find()
        .sort({ createdAt: -1 })
        .limit(6)
        .select(
          "fullName email mobile eventType eventDate eventLocation serviceRequired status createdAt"
        )
        .lean(),
    ]);

    counts = {
      enquiries,
      newEnquiries,
      contactedEnquiries,
      bookedEnquiries,
      archivedEnquiries,
      fragrances,
      services,
      experiences,
      videos,
    };

    recentEnquiries = recent.map((doc) => ({
      _id: String(doc._id),
      fullName: String(doc.fullName || ""),
      email: String(doc.email || ""),
      mobile: String(doc.mobile || ""),
      eventType: String(doc.eventType || ""),
      eventDate: doc.eventDate ? String(doc.eventDate) : "",
      eventLocation: String(doc.eventLocation || ""),
      serviceRequired: String(doc.serviceRequired || ""),
      status: String(doc.status || "new"),
      createdAt: doc.createdAt as Date,
    }));
  }

  const conversionRate =
    counts.enquiries > 0
      ? Math.round((counts.bookedEnquiries / counts.enquiries) * 100)
      : 0;

  const activeLeads = counts.newEnquiries + counts.contactedEnquiries;

  const pipelineRows = [
    { key: "new", count: counts.newEnquiries },
    { key: "contacted", count: counts.contactedEnquiries },
    { key: "booked", count: counts.bookedEnquiries },
    { key: "archived", count: counts.archivedEnquiries },
  ];

  const catalogTotal =
    counts.fragrances + counts.services + counts.experiences + counts.videos;

  const catalogSections = [
    {
      label: "Fragrances",
      description: "Signature scents & notes",
      count: counts.fragrances,
      href: "/fragrances",
      Icon: Flower2,
      accent: "bg-rose-50 text-rose-600 border-rose-100",
    },
    {
      label: "Services",
      description: "Event & gifting offerings",
      count: counts.services,
      href: "/services",
      Icon: Briefcase,
      accent: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      label: "Experiences",
      description: "Curated brand activations",
      count: counts.experiences,
      href: "/experiences",
      Icon: Compass,
      accent: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      label: "Gallery Videos",
      description: "About Us & showcase reels",
      count: counts.videos,
      href: "/videos",
      Icon: Film,
      accent: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
  ];

  const todayLabel = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <AdminShell title="Dashboard Overview">
      <div className="space-y-6">
        {/* Executive Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {todayLabel}
            </p>
            <h2 className="mt-0.5 font-sans text-lg font-semibold tracking-tight text-slate-900">
              Operations &amp; CRM Summary
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm">
              <Link href="/settings" className="inline-flex items-center gap-1.5">
                <Settings className="size-3.5" />
                <span>Site Settings</span>
              </Link>
            </Button>
            <Button size="sm">
              <Link href="/enquiries" className="inline-flex items-center gap-1.5">
                <Inbox className="size-3.5" />
                <span>Manage Enquiries</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Top KPI Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Link href="/enquiries" className="group block">
            <Card className="h-full transition-all duration-150 group-hover:border-foreground/25 group-hover:shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription className="font-medium">
                  Total Enquiries
                </CardDescription>
                <span className="flex size-6 items-center justify-center rounded-lg border bg-muted/50 text-muted-foreground">
                  <Inbox className="size-4" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold tracking-tight tabular-nums">
                  {counts.enquiries}
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {activeLeads}
                  </span>{" "}
                  active in pipeline
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/enquiries?status=new" className="group block">
            <Card className="h-full transition-all duration-150 group-hover:border-amber-300 group-hover:shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription className="font-medium">
                  Awaiting Response
                </CardDescription>
                <span className="flex size-6 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-600">
                  <Clock className="size-4" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold tracking-tight tabular-nums">
                    {counts.newEnquiries}
                  </span>
                  {counts.newEnquiries > 0 && (
                    <Badge
                      variant="outline"
                      className="border-amber-200 bg-amber-50 text-xs font-medium text-amber-700"
                    >
                      Needs action
                    </Badge>
                  )}
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  New leads requiring first contact
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/enquiries?status=booked" className="group block">
            <Card className="h-full transition-all duration-150 group-hover:border-emerald-300 group-hover:shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription className="font-medium">
                  Booked Events
                </CardDescription>
                <span className="flex size-6 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="size-4" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold tracking-tight tabular-nums">
                    {counts.bookedEnquiries}
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-md bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700">
                    <TrendingUp className="size-3" />
                    {conversionRate}%
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Lead-to-booking conversion rate
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/fragrances" className="group block">
            <Card className="h-full transition-all duration-150 group-hover:border-foreground/25 group-hover:shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription className="font-medium">
                  Published Catalog
                </CardDescription>
                <span className="flex size-6 items-center justify-center rounded-lg border bg-muted/50 text-muted-foreground">
                  <Flower2 className="size-4" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold tracking-tight tabular-nums">
                  {catalogTotal}
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Across fragrances, services &amp; media
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Main CRM Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Recent Enquiries Table */}
          <Card className="flex h-full flex-col lg:col-span-8">
            <CardHeader className="flex flex-row items-center justify-between gap-4 border-b pb-4">
              <div>
                <CardTitle className="text-base font-semibold">Recent Enquiries</CardTitle>
                <CardDescription>
                  Latest incoming client leads and event requests.
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Link
                  href="/enquiries"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="size-3.5 shrink-0" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              {recentEnquiries.length === 0 ? (
                <div className="flex h-full min-h-[220px] flex-col items-center justify-center p-8 text-center">
                  <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Inbox className="size-5" />
                  </div>
                  <p className="mt-3 text-sm font-medium">No enquiries yet</p>
                  <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                    Incoming leads from the website contact form will appear
                    here automatically.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/30 hover:bg-muted/30">
                        <TableHead className="pl-6">Client</TableHead>
                        <TableHead>Event Details</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="pr-6 text-right">
                          Received
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentEnquiries.map((item) => {
                        const meta =
                          STATUS_META[item.status] || STATUS_META.new;
                        return (
                          <TableRow key={item._id} className="group">
                            <TableCell className="pl-6 align-top">
                              <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground/80">
                                  {getInitials(item.fullName)}
                                </span>
                                <div className="min-w-0">
                                  <div className="truncate font-medium">
                                    {item.fullName}
                                  </div>
                                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                                    {item.email && (
                                      <span className="inline-flex items-center gap-1 truncate">
                                        <Mail className="size-3 shrink-0" />
                                        {item.email}
                                      </span>
                                    )}
                                    {item.mobile && (
                                      <span className="inline-flex items-center gap-1">
                                        <Phone className="size-3 shrink-0" />
                                        {item.mobile}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="align-top">
                              <div className="text-sm font-medium">
                                {item.eventType || "General Enquiry"}
                              </div>
                              <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                                {item.eventLocation && (
                                  <span className="inline-flex items-center gap-1">
                                    <MapPin className="size-3 shrink-0" />
                                    {item.eventLocation}
                                  </span>
                                )}
                                {item.eventDate && (
                                  <span className="inline-flex items-center gap-1">
                                    <Calendar className="size-3 shrink-0" />
                                    {item.eventDate}
                                  </span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="align-top">
                              <Badge
                                variant="outline"
                                className={meta.badgeClass}
                              >
                                {meta.label}
                              </Badge>
                            </TableCell>
                            <TableCell className="pr-6 text-right align-top text-xs whitespace-nowrap text-muted-foreground">
                              {formatShortDate(item.createdAt)}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Right Column: Pipeline Breakdown */}
          <Card className="flex h-full flex-col lg:col-span-4">
            <CardHeader className="border-b pb-4">
              <CardTitle className="text-base font-semibold">Enquiry Pipeline</CardTitle>
              <CardDescription>
                Distribution across CRM stages.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-6 pt-5">
              <div className="space-y-5">
                {/* Stacked Distribution Bar */}
                <div className="space-y-2">
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
                    {counts.enquiries > 0 &&
                      pipelineRows.map((row) => {
                        const meta = STATUS_META[row.key] || STATUS_META.new;
                        const pct = (row.count / counts.enquiries) * 100;
                        if (pct <= 0) return null;
                        return (
                          <div
                            key={row.key}
                            className={`h-full ${meta.barClass}`}
                            style={{ width: `${pct}%` }}
                            title={`${meta.label}: ${row.count}`}
                          />
                        );
                      })}
                  </div>
                </div>

                {/* Stage Breakdown Rows */}
                <div className="space-y-4">
                  {pipelineRows.map((row) => {
                    const meta = STATUS_META[row.key] || STATUS_META.new;
                    const pct =
                      counts.enquiries > 0
                        ? Math.round((row.count / counts.enquiries) * 100)
                        : 0;
                    return (
                      <Link
                        key={row.key}
                        href={`/enquiries?status=${row.key}`}
                        className="group block space-y-1.5 rounded-md p-1.5 -mx-1.5 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-2 font-medium">
                            <span
                              className={`size-2 rounded-full ${meta.dotClass}`}
                            />
                            {meta.label}
                          </span>
                          <span className="tabular-nums text-muted-foreground">
                            <span className="font-medium text-foreground">
                              {row.count}
                            </span>{" "}
                            ({pct}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full transition-all ${meta.barClass}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
                <span>Conversion rate</span>
                <span className="font-semibold text-foreground tabular-nums">
                  {conversionRate}% booked
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Catalog & Content Management */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold tracking-tight text-slate-900">
              Catalog &amp; Content
            </h3>
            <span className="text-xs text-muted-foreground">
              {catalogTotal} total items published
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {catalogSections.map((section) => {
              const Icon = section.Icon;
              return (
                <Link
                  key={section.href}
                  href={section.href}
                  className="group block"
                >
                  <Card className="h-full transition-all duration-150 group-hover:border-foreground/25 group-hover:shadow-sm">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex size-10 shrink-0 items-center justify-center rounded-lg border ${section.accent}`}
                        >
                          <Icon className="size-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold">
                              {section.label}
                            </span>
                            <Badge
                              variant="secondary"
                              className="px-2 py-0.5 text-xs font-medium tabular-nums"
                            >
                              {section.count}
                            </Badge>
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {section.description}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
