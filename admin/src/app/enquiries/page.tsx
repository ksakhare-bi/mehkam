"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

interface EnquiryRow {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  eventType: string;
  eventDate?: string;
  eventLocation: string;
  serviceRequired: string;
  message?: string;
  status: string;
  createdAt?: string;
}

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "booked", label: "Booked" },
  { value: "archived", label: "Archived" },
];

const PAGE_SIZE = 15;

export default function AdminEnquiriesPage() {
  const [items, setItems] = useState<EnquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const [refreshTick, setRefreshTick] = useState(0);
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRow | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] = useState<EnquiryRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({
      page: String(page),
      limit: String(PAGE_SIZE),
      status: statusFilter,
    });
    fetch(`/api/enquiries?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setItems(data.items || []);
        setTotal(data.total ?? 0);
        setTotalPages(data.totalPages ?? 1);
      })
      .catch(() => {
        if (active) toast.error("Failed to load enquiries");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, statusFilter, refreshTick]);

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch("/api/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) {
        toast.error("Failed to update status");
        return;
      }
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      setSelectedEnquiry((prev) =>
        prev && prev.id === id ? { ...prev, status } : prev
      );
      toast.success("Enquiry status updated");
    } catch {
      toast.error("Error updating enquiry");
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/enquiries?id=${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Failed to delete enquiry");
        return;
      }
      setSelectedEnquiry((prev) =>
        prev && prev.id === deleteTarget.id ? null : prev
      );
      setDeleteTarget(null);
      toast.success("Enquiry deleted");
      if (items.length === 1 && page > 1) {
        setLoading(true);
        setPage((p) => p - 1);
      } else {
        setLoading(true);
        setRefreshTick((t) => t + 1);
      }
    } catch {
      toast.error("Error deleting enquiry");
    } finally {
      setDeleting(false);
    }
  }

  const startIdx = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const endIdx = Math.min(total, page * PAGE_SIZE);

  return (
    <AdminShell title="Enquiries & Consultation Requests">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-charcoal/75 tabular-nums">
          {total > 0
            ? `Showing ${startIdx}–${endIdx} of ${total} enquiries`
            : "0 enquiries"}
        </p>

        <div className="flex items-center gap-2">
          <span className="text-[10.5px] uppercase tracking-[0.16em] text-gold-text font-medium">
            Filter:
          </span>
          <Select
            value={statusFilter}
            onValueChange={(val) => {
              if (val) {
                setLoading(true);
                setStatusFilter(val);
                setPage(1);
              }
            }}
          >
            <SelectTrigger className="h-8 w-[140px] rounded-none border-gold/40 bg-white text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-cream border-gold/40 rounded-none">
              <SelectItem value="all">All Statuses</SelectItem>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-charcoal/70">Loading enquiries...</p>
      ) : items.length === 0 ? (
        <div className="jharokha-card p-10 text-center">
          <p className="font-display text-2xl text-royal">No enquiries yet</p>
          <p className="mt-2 text-xs text-charcoal/75">
            Submitted consultation requests from the frontend website will
            appear here.
          </p>
        </div>
      ) : (
        <div className="jharokha-card overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Event &amp; Service</TableHead>
                <TableHead>Date &amp; Location</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => {
                const msg = item.message?.trim() || "";
                const hasLongMessage = msg.length > 75;

                return (
                  <TableRow key={item.id}>
                    <TableCell className="align-top">
                      <p className="font-medium text-royal">{item.fullName}</p>
                      <p className="text-xs text-charcoal/75">{item.mobile}</p>
                      <p className="text-xs text-charcoal/75">{item.email}</p>
                    </TableCell>
                    <TableCell className="align-top">
                      {item.eventType &&
                      item.eventType !== item.serviceRequired ? (
                        <p className="text-xs font-medium">{item.eventType}</p>
                      ) : null}
                      <p className="text-xs text-gold">
                        {item.serviceRequired}
                      </p>
                    </TableCell>
                    <TableCell className="align-top">
                      <p className="text-xs">{item.eventDate || "Flexible"}</p>
                      <p className="text-xs text-charcoal/75">
                        {item.eventLocation}
                      </p>
                    </TableCell>
                    <TableCell className="align-top max-w-[260px] whitespace-normal">
                      <p className="text-xs text-charcoal/80 line-clamp-2 break-words">
                        {msg || "—"}
                      </p>
                      {hasLongMessage ? (
                        <Button
                          type="button"
                          variant="link"
                          size="sm"
                          onClick={() => setSelectedEnquiry(item)}
                          className="h-auto p-0 mt-1 text-[11px] uppercase tracking-[0.14em] text-royal hover:text-gold"
                        >
                          Read Full Message
                        </Button>
                      ) : null}
                    </TableCell>
                    <TableCell className="align-top">
                      <div className="flex flex-col gap-1.5">
                        <Badge
                          variant="outline"
                          className="w-fit uppercase text-[10px] border-gold/60"
                        >
                          {item.status}
                        </Badge>
                        <Select
                          value={item.status}
                          onValueChange={(val) => {
                            if (val) updateStatus(item.id, val);
                          }}
                        >
                          <SelectTrigger className="h-8 w-[128px] rounded-none border-gold/40 bg-white text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-cream border-gold/40 rounded-none">
                            {STATUS_OPTIONS.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </TableCell>
                    <TableCell className="align-top text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setSelectedEnquiry(item)}
                          aria-label="View enquiry details"
                          title="View enquiry details"
                          className="h-8 w-8 text-royal hover:bg-ivory/60"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteTarget(item)}
                          aria-label="Delete enquiry"
                          title="Delete enquiry"
                          className="h-8 w-8 text-red-700 hover:bg-red-50 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {totalPages > 1 ? (
            <div className="flex items-center justify-between gap-3 border-t border-gold/25 px-4 py-3 bg-cream/40">
              <p className="text-xs text-charcoal/75 tabular-nums">
                Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => {
                    setLoading(true);
                    setPage((p) => Math.max(1, p - 1));
                  }}
                  className="rounded-none border-gold/45 text-xs h-8"
                >
                  <ChevronLeft className="h-3.5 w-3.5 mr-1" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => {
                    setLoading(true);
                    setPage((p) => Math.min(totalPages, p + 1));
                  }}
                  className="rounded-none border-gold/45 text-xs h-8"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Enquiry Details Modal */}
      <Dialog
        open={Boolean(selectedEnquiry)}
        onOpenChange={(open) => {
          if (!open) setSelectedEnquiry(null);
        }}
      >
        <DialogContent className="bg-cream border border-gold/50 rounded-none sm:max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedEnquiry ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-royal">
                  {selectedEnquiry.fullName}
                </DialogTitle>
                <DialogDescription className="text-xs text-charcoal/75">
                  {selectedEnquiry.eventType} · {selectedEnquiry.serviceRequired}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-2 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-y border-gold/25 py-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-gold-text">
                      Mobile
                    </p>
                    <p className="mt-0.5 font-medium text-charcoal">
                      {selectedEnquiry.mobile}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-gold-text">
                      Email
                    </p>
                    <p className="mt-0.5 font-medium text-charcoal break-all">
                      {selectedEnquiry.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-gold-text">
                      Event Date
                    </p>
                    <p className="mt-0.5 font-medium text-charcoal">
                      {selectedEnquiry.eventDate || "Flexible"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-gold-text">
                      Event Location
                    </p>
                    <p className="mt-0.5 font-medium text-charcoal">
                      {selectedEnquiry.eventLocation}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-gold-text mb-1.5">
                    Message
                  </p>
                  <div className="p-3.5 bg-white border border-gold/30 text-sm text-charcoal leading-relaxed whitespace-pre-wrap break-words max-h-60 overflow-y-auto">
                    {selectedEnquiry.message?.trim() || "No message provided."}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-gold-text">
                      Status:
                    </span>
                    <Select
                      value={selectedEnquiry.status}
                      onValueChange={(val) => {
                        if (val) updateStatus(selectedEnquiry.id, val);
                      }}
                    >
                      <SelectTrigger className="h-8 w-[135px] rounded-none border-gold/40 bg-white text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-cream border-gold/40 rounded-none">
                        {STATUS_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeleteTarget(selectedEnquiry)}
                    className="rounded-none text-xs"
                  >
                    <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                    Delete
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete Enquiry"
        itemName={deleteTarget?.fullName}
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </AdminShell>
  );
}
