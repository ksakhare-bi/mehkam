"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Activity,
  Check,
  Clock,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  MonitorSmartphone,
  MousePointerClick,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

interface AnalyticsReport {
  configured: boolean;
  days: number;
  realtimeActiveUsers: number;
  summary: {
    activeUsers: number;
    newUsers: number;
    sessions: number;
    engagedSessions: number;
    screenPageViews: number;
    engagementRate: number;
    averageSessionDuration: number;
    bounceRate: number;
    conversions: number;
  };
  topPages: Array<{
    path: string;
    views: number;
    activeUsers: number;
    avgDuration: number;
  }>;
  trafficSources: Array<{
    channel: string;
    sessions: number;
    activeUsers: number;
  }>;
  devices: Array<{
    device: string;
    activeUsers: number;
    sessions: number;
  }>;
  countries: Array<{
    country: string;
    activeUsers: number;
    sessions: number;
  }>;
  events: Array<{
    name: string;
    count: number;
    users: number;
  }>;
  dailyTrend: Array<{
    date: string;
    activeUsers: number;
    sessions: number;
    views: number;
  }>;
}

function formatDuration(seconds: number): string {
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}m ${String(secs).padStart(2, "0")}s`;
}

export function AnalyticsSettingsPanel() {
  const [loading, setLoading] = useState(true);
  const [measurementId, setMeasurementId] = useState("");
  const [propertyId, setPropertyId] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [hasPrivateKey, setHasPrivateKey] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [showConfigForm, setShowConfigForm] = useState(false);

  const [days, setDays] = useState(30);
  const [report, setReport] = useState<AnalyticsReport | null>(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [clearing, setClearing] = useState(false);

  const loadReport = useCallback(async (rangeDays: number) => {
    setReportLoading(true);
    setReportError(null);
    try {
      const res = await fetch(
        `/api/settings/analytics/report?days=${rangeDays}`
      );
      const data = await res.json();
      if (!res.ok) {
        setReportError(
          data.error || "Failed to load Google Analytics report."
        );
        setReport(null);
        return;
      }
      setReport(data as AnalyticsReport);
    } catch {
      setReportError("Failed to load Google Analytics report.");
    } finally {
      setReportLoading(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    fetch("/api/settings/analytics")
      .then((r) => r.json())
      .then((res) => {
        const isConfigured = Boolean(res.configured);
        setConfigured(isConfigured);
        setShowConfigForm(false);
        setMeasurementId(res.measurementId || "");
        setPropertyId(res.propertyId || "");
        setClientEmail(res.clientEmail || "");
        setHasPrivateKey(Boolean(res.hasPrivateKey));
        if (isConfigured) {
          void loadReport(30);
        }
      })
      .catch(() => {
        toast.error("Failed to load Analytics settings");
      })
      .finally(() => setLoading(false));
  }, [loadReport]);

  const handleDaysChange = (val: string | null) => {
    if (!val) return;
    const nextDays = Number(val);
    setDays(nextDays);
    if (configured) void loadReport(nextDays);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings/analytics", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          measurementId: measurementId.trim(),
          propertyId: propertyId.trim(),
          clientEmail: clientEmail.trim(),
          ...(privateKey.trim() ? { privateKey: privateKey.trim() } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save Analytics settings");
        return;
      }
      const isConfigured = Boolean(data.configured);
      setConfigured(isConfigured);
      setHasPrivateKey(Boolean(data.hasPrivateKey));
      setPrivateKey("");
      setShowConfigForm(false);
      toast.success("Analytics settings saved.");
      if (isConfigured) {
        void loadReport(days);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmClear = async () => {
    setClearing(true);
    try {
      const res = await fetch("/api/settings/analytics", { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to clear Analytics settings");
        setConfirmClearOpen(false);
        return;
      }
      setConfigured(false);
      setShowConfigForm(true);
      setReport(null);
      setReportError(null);
      setMeasurementId("");
      setPropertyId("");
      setClientEmail("");
      setPrivateKey("");
      setHasPrivateKey(false);
      toast.success("Analytics credentials removed.");
      setConfirmClearOpen(false);
    } finally {
      setClearing(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          Loading Google Analytics…
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b">
          <div>
            <CardTitle>Google Analytics 4 · Full Report</CardTitle>
            <CardDescription>
              Live website traffic, engagement, sources, devices, locations, and
              events
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {configured && report?.configured && (
              <Badge
                variant="outline"
                className="border-emerald-200 bg-emerald-50 text-emerald-700 gap-1.5"
              >
                <span className="size-1.5 rounded-full bg-emerald-500" />
                {report.realtimeActiveUsers} live now
              </Badge>
            )}

            {configured && (
              <>
                <Select value={String(days)} onValueChange={handleDaysChange}>
                  <SelectTrigger className="h-8 w-[140px] text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="90">Last 90 days</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => loadReport(days)}
                  disabled={reportLoading}
                  className="gap-1.5"
                >
                  <RefreshCw
                    className={`size-3.5 ${reportLoading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </Button>
              </>
            )}
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          {!configured ? (
            <div className="rounded-lg border bg-muted/50 p-4">
              <p className="text-sm font-medium">GA4 Data API not connected</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Set <code>GA_PROPERTY_ID</code>, <code>GA_CLIENT_EMAIL</code>,
                and <code>GA_PRIVATE_KEY</code> in <code>admin/.env.local</code>{" "}
                to view live traffic, channels, devices, countries, events, and
                top pages.
              </p>
            </div>
          ) : reportLoading && !report ? (
            <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Fetching Google Analytics metrics…
            </div>
          ) : reportError ? (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs text-destructive">
              {reportError}
            </div>
          ) : report?.configured ? (
            <div className="space-y-6">
              {/* Primary + Engagement KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                <Card>
                  <CardHeader className="pb-1 pt-3.5 px-4 flex flex-row items-center justify-between space-y-0">
                    <CardDescription className="text-xs">Users</CardDescription>
                    <Users className="size-3.5 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="px-4 pb-3.5">
                    <p className="text-xl font-semibold tabular-nums">
                      {report.summary.activeUsers.toLocaleString("en-IN")}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-1 pt-3.5 px-4 flex flex-row items-center justify-between space-y-0">
                    <CardDescription className="text-xs">
                      New Users
                    </CardDescription>
                    <UserPlus className="size-3.5 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="px-4 pb-3.5">
                    <p className="text-xl font-semibold tabular-nums">
                      {report.summary.newUsers.toLocaleString("en-IN")}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-1 pt-3.5 px-4 flex flex-row items-center justify-between space-y-0">
                    <CardDescription className="text-xs">
                      Sessions
                    </CardDescription>
                    <Activity className="size-3.5 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="px-4 pb-3.5">
                    <p className="text-xl font-semibold tabular-nums">
                      {report.summary.sessions.toLocaleString("en-IN")}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-1 pt-3.5 px-4 flex flex-row items-center justify-between space-y-0">
                    <CardDescription className="text-xs">
                      Page Views
                    </CardDescription>
                    <Eye className="size-3.5 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="px-4 pb-3.5">
                    <p className="text-xl font-semibold tabular-nums">
                      {report.summary.screenPageViews.toLocaleString("en-IN")}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-1 pt-3.5 px-4 flex flex-row items-center justify-between space-y-0">
                    <CardDescription className="text-xs">
                      Avg. Time
                    </CardDescription>
                    <Clock className="size-3.5 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="px-4 pb-3.5">
                    <p className="text-xl font-semibold tabular-nums">
                      {formatDuration(report.summary.averageSessionDuration)}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-1 pt-3.5 px-4 flex flex-row items-center justify-between space-y-0">
                    <CardDescription className="text-xs">
                      Engagement
                    </CardDescription>
                    <MousePointerClick className="size-3.5 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="px-4 pb-3.5">
                    <p className="text-xl font-semibold tabular-nums">
                      {(report.summary.engagementRate * 100).toFixed(1)}%
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Daily Traffic Graph */}
              {report.dailyTrend.length > 0 && (() => {
                const maxViews = Math.max(
                  1,
                  ...report.dailyTrend.map((d) => d.views)
                );
                const chartW = 720;
                const chartH = 160;
                const padX = 12;
                const padY = 14;
                const innerW = chartW - padX * 2;
                const innerH = chartH - padY * 2;
                const len = report.dailyTrend.length;

                const viewPoints = report.dailyTrend.map((d, i) => {
                  const x =
                    len === 1
                      ? padX + innerW / 2
                      : padX + (i / (len - 1)) * innerW;
                  const y =
                    padY + innerH - (d.views / maxViews) * innerH;
                  return { x, y, ...d };
                });

                const userPoints = report.dailyTrend.map((d, i) => {
                  const x =
                    len === 1
                      ? padX + innerW / 2
                      : padX + (i / (len - 1)) * innerW;
                  const y =
                    padY + innerH - (d.activeUsers / maxViews) * innerH;
                  return { x, y, ...d };
                });

                const viewLine = viewPoints
                  .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
                  .join(" ");
                const viewArea = `${viewLine} L ${
                  viewPoints[viewPoints.length - 1].x
                } ${padY + innerH} L ${viewPoints[0].x} ${padY + innerH} Z`;

                const userLine = userPoints
                  .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
                  .join(" ");

                return (
                  <Card>
                    <CardHeader className="pb-3 border-b flex flex-row items-center justify-between gap-4">
                      <div>
                        <CardTitle className="text-sm">
                          Daily Traffic (Last 14 Days)
                        </CardTitle>
                        <CardDescription className="text-xs">
                          Page views and active users trend
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-slate-900" />
                          Page Views
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-blue-600" />
                          Active Users
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 bg-slate-50/40">
                      <div className="w-full overflow-hidden">
                        <svg
                          viewBox={`0 0 ${chartW} ${chartH}`}
                          className="h-44 w-full overflow-visible"
                          role="img"
                          aria-label="Daily traffic trend chart"
                        >
                          <defs>
                            <linearGradient
                              id="viewsAreaGrad"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="0%"
                                stopColor="#0f172a"
                                stopOpacity="0.16"
                              />
                              <stop
                                offset="100%"
                                stopColor="#0f172a"
                                stopOpacity="0"
                              />
                            </linearGradient>
                          </defs>
                          {[0, 0.5, 1].map((t) => {
                            const y = padY + innerH * (1 - t);
                            const val = Math.round(maxViews * t);
                            return (
                              <g key={t}>
                                <line
                                  x1={padX}
                                  y1={y}
                                  x2={chartW - padX}
                                  y2={y}
                                  stroke="#e2e8f0"
                                  strokeDasharray="3 3"
                                />
                                <text
                                  x={padX}
                                  y={y - 4}
                                  fontSize="10"
                                  fill="#64748b"
                                >
                                  {val.toLocaleString("en-IN")}
                                </text>
                              </g>
                            );
                          })}
                          <path d={viewArea} fill="url(#viewsAreaGrad)" />
                          <path
                            d={viewLine}
                            fill="none"
                            stroke="#0f172a"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d={userLine}
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {viewPoints.map((p) => (
                            <circle
                              key={`v-${p.date}`}
                              cx={p.x}
                              cy={p.y}
                              r="3"
                              fill="#0f172a"
                            >
                              <title>{`${p.date}: ${p.views} views, ${p.activeUsers} users`}</title>
                            </circle>
                          ))}
                        </svg>
                        <div className="mt-1 flex justify-between px-2 text-[11px] text-muted-foreground font-mono">
                          <span>{report.dailyTrend[0]?.date}</span>
                          <span>
                            {
                              report.dailyTrend[
                                Math.floor(report.dailyTrend.length / 2)
                              ]?.date
                            }
                          </span>
                          <span>
                            {
                              report.dailyTrend[report.dailyTrend.length - 1]
                                ?.date
                            }
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })()}

              {/* Top Pages & Traffic Sources */}
              <div className="grid gap-5 lg:grid-cols-2">
                <Card>
                  <CardHeader className="pb-3 border-b">
                    <CardTitle className="text-sm">Top Pages</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {report.topPages.length === 0 ? (
                      <p className="p-4 text-xs text-muted-foreground">
                        No page data yet.
                      </p>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Path</TableHead>
                            <TableHead className="text-right">Users</TableHead>
                            <TableHead className="text-right">Views</TableHead>
                            <TableHead className="text-right">Avg Time</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {report.topPages.map((p) => (
                            <TableRow key={p.path}>
                              <TableCell className="font-mono text-xs max-w-[200px] truncate">
                                {p.path}
                              </TableCell>
                              <TableCell className="text-right text-muted-foreground tabular-nums">
                                {p.activeUsers.toLocaleString("en-IN")}
                              </TableCell>
                              <TableCell className="text-right font-medium tabular-nums">
                                {p.views.toLocaleString("en-IN")}
                              </TableCell>
                              <TableCell className="text-right text-muted-foreground tabular-nums">
                                {formatDuration(p.avgDuration)}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3 border-b">
                    <CardTitle className="text-sm">Traffic Channels</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {report.trafficSources.length === 0 ? (
                      <p className="p-4 text-xs text-muted-foreground">
                        No channel data yet.
                      </p>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Channel</TableHead>
                            <TableHead className="text-right">Users</TableHead>
                            <TableHead className="text-right">Sessions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {report.trafficSources.map((s) => (
                            <TableRow key={s.channel}>
                              <TableCell className="text-xs font-medium">
                                {s.channel}
                              </TableCell>
                              <TableCell className="text-right text-muted-foreground tabular-nums">
                                {s.activeUsers.toLocaleString("en-IN")}
                              </TableCell>
                              <TableCell className="text-right font-medium tabular-nums">
                                {s.sessions.toLocaleString("en-IN")}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Devices, Countries, Events */}
              <div className="grid gap-5 lg:grid-cols-3">
                <Card>
                  <CardHeader className="pb-3 border-b flex flex-row items-center justify-between space-y-0">
                    <CardTitle className="text-sm">Devices</CardTitle>
                    <MonitorSmartphone className="size-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="p-0">
                    {report.devices.length === 0 ? (
                      <p className="p-4 text-xs text-muted-foreground">
                        No device data yet.
                      </p>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Device</TableHead>
                            <TableHead className="text-right">Users</TableHead>
                            <TableHead className="text-right">Sessions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {report.devices.map((d) => (
                            <TableRow key={d.device}>
                              <TableCell className="text-xs capitalize font-medium">
                                {d.device}
                              </TableCell>
                              <TableCell className="text-right text-muted-foreground tabular-nums">
                                {d.activeUsers.toLocaleString("en-IN")}
                              </TableCell>
                              <TableCell className="text-right font-medium tabular-nums">
                                {d.sessions.toLocaleString("en-IN")}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3 border-b flex flex-row items-center justify-between space-y-0">
                    <CardTitle className="text-sm">Countries</CardTitle>
                    <Globe className="size-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="p-0">
                    {report.countries.length === 0 ? (
                      <p className="p-4 text-xs text-muted-foreground">
                        No country data yet.
                      </p>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Country</TableHead>
                            <TableHead className="text-right">Users</TableHead>
                            <TableHead className="text-right">Sessions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {report.countries.map((c) => (
                            <TableRow key={c.country}>
                              <TableCell className="text-xs font-medium">
                                {c.country}
                              </TableCell>
                              <TableCell className="text-right text-muted-foreground tabular-nums">
                                {c.activeUsers.toLocaleString("en-IN")}
                              </TableCell>
                              <TableCell className="text-right font-medium tabular-nums">
                                {c.sessions.toLocaleString("en-IN")}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3 border-b">
                    <CardTitle className="text-sm">Top Events</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {report.events.length === 0 ? (
                      <p className="p-4 text-xs text-muted-foreground">
                        No event data yet.
                      </p>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Event</TableHead>
                            <TableHead className="text-right">Users</TableHead>
                            <TableHead className="text-right">Count</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {report.events.map((ev) => (
                            <TableRow key={ev.name}>
                              <TableCell className="font-mono text-xs">
                                {ev.name}
                              </TableCell>
                              <TableCell className="text-right text-muted-foreground tabular-nums">
                                {ev.users.toLocaleString("en-IN")}
                              </TableCell>
                              <TableCell className="text-right font-medium tabular-nums">
                                {ev.count.toLocaleString("en-IN")}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Daily Breakdown */}
              {report.dailyTrend.length > 0 && (
                <Card>
                  <CardHeader className="pb-3 border-b">
                    <CardTitle className="text-sm">
                      Daily Traffic (Last 14 Days)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead className="text-right">Users</TableHead>
                          <TableHead className="text-right">Sessions</TableHead>
                          <TableHead className="text-right">Page Views</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {report.dailyTrend.map((d) => (
                          <TableRow key={d.date}>
                            <TableCell className="font-mono text-xs">
                              {d.date}
                            </TableCell>
                            <TableCell className="text-right tabular-nums">
                              {d.activeUsers.toLocaleString("en-IN")}
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground tabular-nums">
                              {d.sessions.toLocaleString("en-IN")}
                            </TableCell>
                            <TableCell className="text-right font-medium tabular-nums">
                              {d.views.toLocaleString("en-IN")}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    </CardContent>
                  </Card>
                )}
            </div>
          ) : null}
        </CardContent>
      </Card>

      {showConfigForm && (
        <Card className="max-w-2xl">
          <CardHeader className="flex flex-row items-center justify-between gap-4 border-b">
            <div>
              <CardTitle>GA4 Credentials</CardTitle>
              <CardDescription>
                Private key is encrypted (AES-256-GCM) and never returned to the
                browser.
              </CardDescription>
            </div>
            {configured && (
              <Badge
                variant="outline"
                className="border-emerald-200 bg-emerald-50 text-emerald-700 gap-1"
              >
                <ShieldCheck className="size-3.5" /> Connected
              </Badge>
            )}
          </CardHeader>

          <CardContent className="pt-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Measurement ID</Label>
                  <Input
                    value={measurementId}
                    onChange={(e) => setMeasurementId(e.target.value)}
                    placeholder="G-F5JM4DP9F0"
                    className="font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>GA4 Property ID</Label>
                  <Input
                    required
                    value={propertyId}
                    onChange={(e) => setPropertyId(e.target.value)}
                    placeholder="412345678"
                    className="font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Service Account Client Email</Label>
                <Input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="ga-reader@your-project.iam.gserviceaccount.com"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label>Service Account Private Key (PEM)</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowKey((s) => !s)}
                    className="h-7 px-2 text-xs gap-1"
                  >
                    {showKey ? (
                      <EyeOff className="size-3.5" />
                    ) : (
                      <Eye className="size-3.5" />
                    )}
                    {showKey ? "Hide" : "Show"}
                  </Button>
                </div>
                {showKey ? (
                  <Textarea
                    rows={4}
                    required={!hasPrivateKey}
                    value={privateKey}
                    onChange={(e) => setPrivateKey(e.target.value)}
                    placeholder={
                      hasPrivateKey
                        ? "Encrypted key is saved. Paste a new PEM key only to replace it."
                        : "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
                    }
                    className="font-mono text-xs"
                  />
                ) : (
                  <Input
                    type="password"
                    required={!hasPrivateKey}
                    value={privateKey}
                    onChange={(e) => setPrivateKey(e.target.value)}
                    placeholder={
                      hasPrivateKey
                        ? "•••••••••••••••• (leave blank to keep existing)"
                        : "Paste -----BEGIN PRIVATE KEY-----..."
                    }
                    className="font-mono"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Button
                  type="submit"
                  disabled={saving || clearing}
                  className="gap-2"
                >
                  {saving ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Check className="size-4" />
                  )}
                  Save Credentials
                </Button>

                {configured && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => setConfirmClearOpen(true)}
                    disabled={clearing || saving}
                    className="gap-1.5"
                  >
                    {clearing ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="size-3.5" />
                    )}
                    Clear Credentials
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <DeleteConfirmDialog
        open={confirmClearOpen}
        onOpenChange={setConfirmClearOpen}
        title="Clear Analytics Credentials"
        itemName="Google Analytics credentials"
        loading={clearing}
        onConfirm={handleConfirmClear}
      />
    </div>
  );
}
