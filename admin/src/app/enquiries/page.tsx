"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { Badge } from "@/components/ui/badge";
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
}

export default function AdminEnquiriesPage() {
  const [items, setItems] = useState<EnquiryRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/enquiries")
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => toast.error("Failed to load enquiries"))
      .finally(() => setLoading(false));
  }, []);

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
      toast.success("Enquiry status updated");
    } catch {
      toast.error("Error updating enquiry");
    }
  }

  async function deleteEnquiry(id: string) {
    try {
      const res = await fetch(`/api/enquiries?id=${id}`, { method: "DELETE" });
      if (!res.ok) {
        toast.error("Failed to delete enquiry");
        return;
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
      toast.success("Enquiry deleted");
    } catch {
      toast.error("Error deleting enquiry");
    }
  }

  return (
    <AdminShell title="Enquiries & Consultation Requests">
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
                <TableHead>Event & Service</TableHead>
                <TableHead>Date & Location</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <p className="font-medium text-royal">{item.fullName}</p>
                    <p className="text-xs text-charcoal/75">{item.mobile}</p>
                    <p className="text-xs text-charcoal/75">{item.email}</p>
                  </TableCell>
                  <TableCell>
                    <p className="text-xs font-medium">{item.eventType}</p>
                    <p className="text-xs text-gold">{item.serviceRequired}</p>
                  </TableCell>
                  <TableCell>
                    <p className="text-xs">{item.eventDate || "Flexible"}</p>
                    <p className="text-xs text-charcoal/75">
                      {item.eventLocation}
                    </p>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-xs text-charcoal/80 line-clamp-3">
                      {item.message || "—"}
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1.5">
                      <Badge
                        variant="outline"
                        className="w-fit uppercase text-[10px] border-gold/60"
                      >
                        {item.status}
                      </Badge>
                      <select
                        value={item.status}
                        onChange={(e) => updateStatus(item.id, e.target.value)}
                        className="text-xs border border-gold/40 bg-cream px-2 py-1"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="booked">Booked</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <button
                      type="button"
                      onClick={() => deleteEnquiry(item.id)}
                      aria-label="Delete enquiry"
                      className="p-2 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </AdminShell>
  );
}
