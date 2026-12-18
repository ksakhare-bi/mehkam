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

  // Build last 7 days buckets
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 6);

  const dailyBuckets: Array<{ key: string; label: string; count: number }> = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(sevenDaysAgo);
    d.setDate(sevenDaysAgo.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-IN", { weekday: "short" });
    dailyBuckets.push({ key, label, count: 0 });
  }

  let topEventTypes: Array<{ name: string; count: number }> = [];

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
      last7DaysDocs,
      eventTypeAgg,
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
      EnquiryModel.find({ createdAt: { $gte: sevenDaysAgo } })
        .select("createdAt")
        .lean(),
      EnquiryModel.aggregate([
        { $match: { eventType: { $exists: true, $ne: "" } } },
        { $group: { _id: "$eventType", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 4 },
      ]),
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

    const bucketMap = new Map(dailyBuckets.map((b) => [b.key, b]));
    for (const doc of last7DaysDocs) {
      if (!doc.createdAt) continue;
      const key = new Date(doc.createdAt).toISOString().slice(0, 10);
      const bucket = bucketMap.get(key);
      if (bucket) bucket.count += 1;
    }

    topEventTypes = eventTypeAgg.map((row) => ({
      name: String(row._id || "Other"),
      count: Number(row.count || 0),
    }));
  }

  const conversionRate =
    counts.enquiries > 0
      ? Math.round((counts.bookedEnquiries / counts.enquiries) * 100)
      : 0;

  const activeLeads = counts.newEnquiries + counts.contactedEnquiries;
  const maxDailyCount = Math.max(1, ...dailyBuckets.map((b) => b.count));
  const last7Total = dailyBuckets.reduce((sum, b) => sum + b.count, 0);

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
      accent: "bg-rose-50 text-rose-600 border-rose-200/70",
    },
    {
      label: "Services",
      description: "Event & gifting offerings",
      count: counts.services,
      href: "/services",
      Icon: Briefcase,
      accent: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
    },
    {
      label: "Experiences",
      description: "Curated brand activations",
      count: counts.experiences,
      href: "/experiences",
      Icon: Compass,
      accent: "bg-amber-50 text-amber-600 border-amber-200/70",
    },
    {
      label: "Gallery Videos",
      description: "About Us & showcase reels",
      count: counts.videos,
      href: "/videos",
      Icon: Film,
      accent: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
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
      <div className="space-y-6 font-sans">
        {/* Executive Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {todayLabel}
            </p>
            <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">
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

        {/* Top KPI Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Link href="/enquiries" className="group block">
            <Card className="h-full gap-1 rounded-lg border border-slate-200/90 bg-white px-4 py-3 shadow-none transition-colors duration-100 group-hover:border-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">
                  Total Enquiries
                </span>
                <Inbox className="size-3.5 text-slate-400" />
              </div>
              <div className="mt-1 text-xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {counts.enquiries}
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                <span className="font-medium text-slate-700">
                  {activeLeads}
                </span>{" "}
                active in pipeline
              </p>
            </Card>
          </Link>

          <Link href="/enquiries?status=new" className="group block">
            <Card className="h-full gap-1 rounded-lg border border-slate-200/90 bg-white px-4 py-3 shadow-none transition-colors duration-100 group-hover:border-amber-300">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">
                  Awaiting Response
                </span>
                <Clock className="size-3.5 text-amber-600" />
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  {counts.newEnquiries}
                </span>
                {counts.newEnquiries > 0 && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700">
                    <span className="size-1.5 rounded-full bg-amber-500" />
                    Needs action
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500">
                New leads requiring first contact
              </p>
            </Card>
          </Link>

          <Link href="/enquiries?status=booked" className="group block">
            <Card className="h-full gap-1 rounded-lg border border-slate-200/90 bg-white px-4 py-3 shadow-none transition-colors duration-100 group-hover:border-emerald-300">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">
                  Booked Events
                </span>
                <CheckCircle2 className="size-3.5 text-emerald-600" />
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  {counts.bookedEnquiries}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-emerald-700 tabular-nums">
                  <TrendingUp className="size-3" />
                  {conversionRate}%
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Lead-to-booking conversion
              </p>
            </Card>
          </Link>

          <Link href="/fragrances" className="group block">
            <Card className="h-full gap-1 rounded-lg border border-slate-200/90 bg-white px-4 py-3 shadow-none transition-colors duration-100 group-hover:border-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">
                  Published Catalog
                </span>
                <Flower2 className="size-3.5 text-slate-400" />
              </div>
              <div className="mt-1 text-xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {catalogTotal}
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Across fragrances, services &amp; media
              </p>
            </Card>
          </Link>
        </div>

        {/* Analytics & Insights Row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* 7-Day Enquiry Volume */}
          <Card className="gap-3 rounded-lg border border-slate-200/90 bg-white px-4 py-3 shadow-none lg:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  7-Day Enquiry Volume
                </h3>
                <p className="text-xs text-slate-500">
                  Daily incoming leads over the past week
                </p>
              </div>
              <span className="text-xs font-medium text-slate-700 tabular-nums">
                {last7Total} this week
              </span>
            </div>
            <div className="mt-4 flex h-28 items-end gap-2">
              {dailyBuckets.map((bucket) => {
                const heightPct =
                  bucket.count > 0
                    ? Math.max(12, Math.round((bucket.count / maxDailyCount) * 100))
                    : 6;
                return (
                  <div
                    key={bucket.key}
                    className="flex flex-1 flex-col items-center gap-1.5"
                  >
                    <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                      {bucket.count > 0 ? bucket.count : ""}
                    </span>
                    <div className="flex h-16 w-full items-end rounded-sm bg-slate-100/80 p-0.5">
                      <div
                        className={`w-full rounded-sm transition-all ${
                          bucket.count > 0 ? "bg-slate-900" : "bg-slate-200/80"
                        }`}
                        style={{ height: `${heightPct}%` }}
                        title={`${bucket.label}: ${bucket.count} enquiries`}
                      />
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {bucket.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Top Event Types */}
          <Card className="gap-3 rounded-lg border border-slate-200/90 bg-white px-4 py-3 shadow-none lg:col-span-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Top Event Types
                </h3>
                <p className="text-xs text-slate-500">
                  Most requested occasions
                </p>
              </div>
              <Link
                href="/enquiries"
                className="text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                Details →
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {topEventTypes.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  No event type data yet.
                </p>
              ) : (
                topEventTypes.map((ev) => {
                  const pct =
                    counts.enquiries > 0
                      ? Math.round((ev.count / counts.enquiries) * 100)
                      : 0;
                  return (
                    <div key={ev.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="truncate font-medium text-slate-700">
                          {ev.name}
                        </span>
                        <span className="tabular-nums text-slate-500">
                          {ev.count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-slate-800"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </Card>
        </div>

        {/* Main CRM Grid */}
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
          {/* Recent Enquiries Table */}
          <Card className="flex h-full flex-col rounded-lg border border-slate-200/90 bg-white shadow-none lg:col-span-8">
            <CardHeader className="flex flex-row items-center justify-between gap-4 border-b border-slate-100 px-4 py-3">
              <div>
                <CardTitle className="text-sm font-semibold text-slate-900">
                  Recent Enquiries
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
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
                <div className="flex h-full min-h-[200px] flex-col items-center justify-center p-8 text-center">
                  <div className="flex size-9 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <Inbox className="size-4" />
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-slate-900">
                    No enquiries yet
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    Incoming leads from the website contact form will appear
                    here automatically.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50/70 hover:bg-slate-50/70">
                        <TableHead className="px-4 py-2 text-xs font-medium text-slate-500">
                          Client
                        </TableHead>
                        <TableHead className="px-3 py-2 text-xs font-medium text-slate-500">
                          Event Details
                        </TableHead>
                        <TableHead className="px-3 py-2 text-xs font-medium text-slate-500">
                          Status
                        </TableHead>
                        <TableHead className="px-4 py-2 text-right text-xs font-medium text-slate-500">
                          Received
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentEnquiries.map((item) => {
                        const meta =
                          STATUS_META[item.status] || STATUS_META.new;
                        return (
                          <TableRow
                            key={item._id}
                            className="transition-colors duration-75 hover:bg-slate-50/80"
                          >
                            <TableCell className="px-4 py-2.5 align-top">
                              <div className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700">
                                  {getInitials(item.fullName)}
                                </span>
                                <div className="min-w-0">
                                  <div className="truncate text-xs font-medium text-slate-900">
                                    {item.fullName}
                                  </div>
                                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-slate-500">
                                    {item.email && (
                                      <span className="inline-flex items-center gap-1 truncate">
                                        <Mail className="size-3 shrink-0" />
                                        {item.email}
                                      </span>
                                    )}
                                    {item.mobile && (
                                      <span className="inline-flex items-center gap-1 tabular-nums">
                                        <Phone className="size-3 shrink-0" />
                                        {item.mobile}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="px-3 py-2.5 align-top">
                              <div className="text-xs font-medium text-slate-900">
                                {item.eventType || "General Enquiry"}
                              </div>
                              <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-slate-500">
                                {item.eventLocation && (
                                  <span className="inline-flex items-center gap-1">
                                    <MapPin className="size-3 shrink-0" />
                                    {item.eventLocation}
                                  </span>
                                )}
                                {item.eventDate && (
                                  <span className="inline-flex items-center gap-1 tabular-nums">
                                    <Calendar className="size-3 shrink-0" />
                                    {item.eventDate}
                                  </span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="px-3 py-2.5 align-top">
                              <Badge
                                variant="outline"
                                className={`text-[11px] font-medium ${meta.badgeClass}`}
                              >
                                {meta.label}
                              </Badge>
                            </TableCell>
                            <TableCell className="px-4 py-2.5 text-right align-top text-xs whitespace-nowrap text-slate-500 tabular-nums">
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
          <Card className="flex h-full flex-col rounded-lg border border-slate-200/90 bg-white shadow-none lg:col-span-4">
            <CardHeader className="border-b border-slate-100 px-4 py-3">
              <CardTitle className="text-sm font-semibold text-slate-900">
                Enquiry Pipeline
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Distribution across CRM stages.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-4 p-4">
              <div className="space-y-4">
                {/* Stacked Distribution Bar */}
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-100">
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

                {/* Stage Breakdown Rows */}
                <div className="space-y-2.5">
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
                        className="group -mx-1.5 block space-y-1.5 rounded-md p-1.5 transition-colors hover:bg-slate-50"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                            <span
                              className={`size-2 rounded-full ${meta.dotClass}`}
                            />
                            {meta.label}
                          </span>
                          <span className="tabular-nums text-slate-500">
                            <span className="font-medium text-slate-900">
                              {row.count}
                            </span>{" "}
                            ({pct}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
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

              <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>Conversion rate</span>
                <span className="font-semibold text-slate-900 tabular-nums">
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
            <span className="text-xs text-slate-500 tabular-nums">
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
                  <Card className="h-full rounded-lg border border-slate-200/90 bg-white shadow-none transition-colors duration-100 group-hover:border-slate-300">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex size-9 shrink-0 items-center justify-center rounded-lg border ${section.accent}`}
                        >
                          <Icon className="size-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900">
                              {section.label}
                            </span>
                            <Badge
                              variant="secondary"
                              className="px-1.5 py-0 text-xs font-medium tabular-nums"
                            >
                              {section.count}
                            </Badge>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {section.description}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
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
