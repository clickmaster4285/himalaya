"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, ChevronUp, Loader2, Search, Trash2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DashboardStatCard } from "@/components/dashboard/DashboardStatCard";
import { useDashboardBookings } from "@/components/dashboard/use-dashboard-bookings";
import BookingDetailsPanel from "@/components/dashboard/BookingDetailsPanel";
import type { SafeUser } from "@/lib/user-public";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"] as const;
type BookingStatus = (typeof BOOKING_STATUSES)[number];

const STATUS_LABEL: Record<BookingStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  CANCELLED: "Cancelled",
  COMPLETED: "Completed",
};

/** Shared look for the row action buttons (explicit hover colours, no inherited variant styles). */
const ACTION_BTN =
  "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 font-sans text-[12px] font-semibold shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a55b]/40 disabled:cursor-not-allowed disabled:opacity-45";

export default function ManagerDashboardPage() {
  const { bookings, stats, loading, error, reload } = useDashboardBookings();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [me, setMe] = useState<SafeUser | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | BookingStatus>("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => setMe(d.user ?? null))
      .catch(() => setMe(null));
  }, []);

  async function updateStatus(id: string, status: BookingStatus) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status }),
      });
      if (res.ok) await reload();
    } finally {
      setBusyId(null);
    }
  }

  const isAdmin = me?.role === "SUPERADMIN";

  async function deleteBooking(id: string, reference: string) {
    const ok = window.confirm(
      `Delete booking ${reference}? It will be removed from the dashboard and its villa dates freed up. The record is kept in the database.`,
    );
    if (!ok) return;
    setBusyId(id);
    setActionError(null);
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE", credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setActionError(typeof data.error === "string" ? data.error : `Could not delete booking (HTTP ${res.status}).`);
        return;
      }
      if (expandedId === id) setExpandedId(null);
      await reload();
    } catch {
      setActionError("Could not reach the server.");
    } finally {
      setBusyId(null);
    }
  }

  const name = me?.fullName?.split(/\s+/)[0] ?? (isAdmin ? "Admin" : "Manager");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "ALL" && b.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        b.reference,
        b.experienceType,
        b.packageName,
        b.user?.fullName,
        b.user?.email,
        b.guestPhone,
        b.guestContactEmail,
        b.villaSlug,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [bookings, query, statusFilter]);

  return (
    <div className="mx-auto  space-y-8">
      <div>
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#9a7b3a]">{isAdmin ? "Admin · All bookings" : "Booking manager"}</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1a1816] md:text-[2rem]">
          Hello, {name}
        </h1>
        <p className="mt-2 max-w-2xl font-sans text-[15px] leading-relaxed text-[#5c564c]">
          Below is <strong className="font-semibold text-[#3d3830]">live data</strong> from every guest.{" "}
          <strong className="font-semibold text-[#7a6129]">Confirm</strong> so guests see{" "}
          <strong className="font-semibold text-emerald-800">Confirmed</strong> on their dashboard.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 font-sans text-[15px] text-[#6b655c]">
          <Loader2 className="h-5 w-5 animate-spin text-[#9a7b3a]" aria-hidden />
          Loading estate bookings…
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <DashboardStatCard label="Total requests" value={stats.total} />
            <DashboardStatCard label="Needs your OK" value={stats.pending} tone="amber" />
            <DashboardStatCard label="Confirmed" value={stats.confirmed} tone="emerald" />
            <DashboardStatCard label="Pipeline (PKR)" value={stats.volume.toLocaleString()} />
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <DashboardStatCard label="Unique guests" value={stats.uniqueGuests} hint="Distinct accounts with a booking" />
            <DashboardStatCard label="Completed" value={stats.completed} tone="slate" />
            <DashboardStatCard label="Declined / cancelled" value={stats.cancelled} tone="rose" />
          </div>
        </>
      )}

      {actionError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm font-medium text-red-800">{actionError}</p>
      )}

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm font-medium text-red-800">{error}</p>
      )}

      {!loading && (
        <section className="scroll-mt-8 rounded-3xl border border-[#e0d5c8] bg-gradient-to-b from-white to-[#faf7f2] p-1 shadow-[0_20px_50px_-28px_rgba(28,22,16,0.22)]">
          <div className="overflow-hidden rounded-[1.35rem] border border-[#efe8de] bg-white">
            <div className="flex flex-col gap-4 border-b border-[#f0ebe4] bg-gradient-to-r from-[#faf8f5] to-white px-5 py-5 sm:flex-row sm:items-end sm:justify-between md:px-6">
              <div>
                <h2 className="font-display text-xl font-semibold tracking-tight text-[#1a1816] md:text-[1.35rem]">
                  Booking register
                </h2>
                <p className="mt-1 font-sans text-[13px] text-[#7a7168]">Newest first · confirm or update status</p>
              </div>
              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-[260px]">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8278]" aria-hidden />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search ref, guest, email, villa…"
                    className="h-10 w-full rounded-xl border border-[#ddd4c8] bg-white pl-9 pr-3 font-sans text-[13px] text-[#1a1816] shadow-sm outline-none ring-0 placeholder:text-[#9a938a] focus:border-[#c9a55b]/60 focus:ring-2 focus:ring-[#c9a55b]/15"
                  />
                </div>
                <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as "ALL" | BookingStatus)}>
                  <SelectTrigger className="h-10 w-full rounded-xl border-[#ddd4c8] bg-[#faf8f5] font-sans text-[12px] font-semibold text-[#1a1816] shadow-sm focus:ring-[#c9a55b]/40 sm:w-[170px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="border-[#e5dcc8]">
                    <SelectItem value="ALL" className="text-xs font-medium">
                      All statuses
                    </SelectItem>
                    {BOOKING_STATUSES.map((s) => (
                      <SelectItem key={s} value={s} className="text-xs font-medium">
                        {STATUS_LABEL[s]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button type="button" variant="outline" onClick={reload} className="h-10 rounded-xl">
                  Refresh
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] text-left text-sm">
                <thead className="bg-[#1c1916] font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c9bfb0]">
                  <tr>
                    <th className="px-4 py-3.5 font-medium md:px-5">Ref</th>
                    <th className="px-4 py-3.5 font-medium md:px-5">Guest</th>
                    <th className="px-4 py-3.5 font-medium md:px-5">Experience</th>
                    <th className="px-4 py-3.5 font-medium md:px-5">Package</th>
                    <th className="px-4 py-3.5 font-medium md:px-5">Date</th>
                    <th className="px-4 py-3.5 font-medium md:px-5">Amount</th>
                    <th className="px-4 py-3.5 font-medium md:px-5">Status</th>
                    <th className="px-4 py-3.5 font-medium md:px-5">Actions</th>
                  </tr>
                </thead>
                <tbody className="font-sans">
                  {filtered.map((b, i) => {
                    const busy = busyId === b.id;
                    const expanded = expandedId === b.id;
                    const canExpand = b.experienceType === "Book Your Stay";
                    return (
                      <Fragment key={b.id}>
                        <tr
                          className={cn(
                            "border-t border-[#f2ebe3] align-top transition-colors hover:bg-[#fdfaf6]",
                            i % 2 === 1 && "bg-[#fdfcfa]/80",
                          )}
                        >
                          <td className="whitespace-nowrap px-4 py-3.5 font-mono text-[11px] text-[#5c564c] md:px-5">
                            {b.reference}
                          </td>
                          <td className="px-4 py-3.5 md:px-5">
                            <div className="font-semibold text-[#1a1816]">{b.user.fullName}</div>
                            <div className="text-xs text-[#6b655c]">{b.user.email}</div>
                          </td>
                          <td className="px-4 py-3.5 text-[#3d3830] md:px-5">{b.experienceType}</td>
                          <td className="max-w-[260px] truncate px-4 py-3.5 text-[#5c564c] md:px-5" title={b.packageName}>
                            {b.packageName}
                          </td>
                          <td className="min-w-[140px] px-4 py-3.5 text-[#5c564c] md:px-5">
                            <span className="whitespace-nowrap">
                              {new Date(b.bookingDate).toLocaleDateString(undefined, {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                            {b.checkOutDate ? (
                              <span className="mt-1 block text-[11px] text-[#8a8278]">
                                →{" "}
                                {new Date(b.checkOutDate).toLocaleDateString(undefined, {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </span>
                            ) : null}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 font-medium tabular-nums text-[#1a1816] md:px-5">
                            PKR {b.totalAmount.toLocaleString()}
                          </td>
                          <td className="px-4 py-3.5 md:px-5">
                            <Select
                              value={b.status}
                              disabled={busy}
                              onValueChange={(v) => updateStatus(b.id, v as BookingStatus)}
                            >
                              <SelectTrigger className="h-9 w-[150px] border-[#ddd4c8] bg-[#faf8f5] text-xs font-semibold text-[#1a1816] shadow-sm focus:ring-[#c9a55b]/40">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="border-[#e5dcc8]">
                                {BOOKING_STATUSES.map((s) => (
                                  <SelectItem key={s} value={s} className="text-xs font-medium">
                                    {STATUS_LABEL[s]}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="px-4 py-3.5 md:px-5">
                            <div className="flex flex-nowrap items-center gap-1.5">
                              {b.status === "PENDING" && (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => updateStatus(b.id, "CONFIRMED")}
                                  className={cn(ACTION_BTN, "border-[#9a7b3a] bg-[#9a7b3a] text-white hover:border-[#7f6530] hover:bg-[#7f6530]")}
                                >
                                  {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                                  Confirm
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={!canExpand}
                                aria-expanded={expanded}
                                onClick={() => setExpandedId(expanded ? null : b.id)}
                                className={cn(
                                  ACTION_BTN,
                                  "border-[#ddd4c8] bg-white text-[#1a1816] hover:border-[#c9a55b]/60 hover:bg-[#faf6ef]",
                                  expanded && "border-[#c9a55b]/60 bg-[#faf6ef]",
                                )}
                              >
                                {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                                Details
                              </button>
                              {isAdmin && b.status !== "CONFIRMED" && (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => deleteBooking(b.id, b.reference)}
                                  aria-label={`Delete booking ${b.reference}`}
                                  className={cn(ACTION_BTN, "border-rose-200 bg-white text-rose-700 hover:border-rose-600 hover:bg-rose-600 hover:text-white")}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Delete
                                </button>
                              )}
                              {!isAdmin && b.status === "PENDING" && (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => updateStatus(b.id, "CANCELLED")}
                                  className={cn(ACTION_BTN, "border-[#ddd4c8] bg-white text-[#1a1816] hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800")}
                                >
                                  <XCircle className="h-3.5 w-3.5 text-rose-600" strokeWidth={2} />
                                  Decline
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                        {expanded && (
                          <tr key={`${b.id}-details`} className="border-t border-[#f2ebe3] bg-[#fbf8f3]">
                            <td colSpan={8} className="px-4 py-4 md:px-5">
                              <BookingDetailsPanel booking={b} />
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>

              {filtered.length === 0 && (
                <div className="px-6 py-14 text-center">
                  <p className="font-display text-lg text-[#5c564c]">No bookings found</p>
                  <p className="mx-auto mt-2 max-w-sm font-sans text-sm text-[#8a8278]">
                    Try clearing filters or searching by reference, guest name, email, or villa.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
