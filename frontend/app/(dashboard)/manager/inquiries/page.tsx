"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  FileDown,
  FileText,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { DashboardStatCard } from "@/components/dashboard/DashboardStatCard";
import { exportInquiriesPdf, exportInquiriesWord } from "@/lib/inquiries/export-inquiries-report";
import {
  defaultExportRange,
  formatRangeLabel,
  getRangeForPreset,
  inquiryInRange,
  type DateFilterPreset,
} from "@/lib/inquiries/inquiry-date-filters";

type InquiryStatus = "pending" | "contacted" | "interested" | "booked" | "closed";

type InquiryRow = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  checkInDate: string | null;
  checkOutDate: string | null;
  numberOfGuests: string | null;
  message: string | null;
  source: string | null;
  status: InquiryStatus | null;
  createdAt: string | null;
};

const FILTER_OPTIONS: { value: DateFilterPreset; label: string }[] = [
  { value: "all", label: "All time" },
  { value: "today", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "custom", label: "Custom range" },
];

const INQUIRY_STATUS_OPTIONS: Array<{ value: InquiryStatus; label: string }> = [
  { value: "pending", label: "Pending" },
  { value: "contacted", label: "Contacted" },
  { value: "interested", label: "Interested" },
  { value: "booked", label: "Booked" },
  { value: "closed", label: "Closed" },
];

const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  pending: "Pending",
  contacted: "Contacted",
  interested: "Interested",
  booked: "Booked",
  closed: "Closed",
};

function formatSource(source: string | null) {
  if (!source) return "Website";
  return source
    .split(/[-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function formatWhen(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getStatusBadgeClass(status: InquiryStatus | null | undefined) {
  switch (status) {
    case "contacted":
      return "bg-sky-100 text-sky-800";
    case "interested":
      return "bg-violet-100 text-violet-800";
    case "booked":
      return "bg-emerald-100 text-emerald-800";
    case "closed":
      return "bg-stone-100 text-stone-800";
    default:
      return "bg-amber-100 text-amber-800";
  }
}

export default function ManagerInquiriesPage() {
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [exporting, setExporting] = useState<"pdf" | "word" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<DateFilterPreset>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | InquiryStatus>("all");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [exportFrom, setExportFrom] = useState("");
  const [exportTo, setExportTo] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 5;
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => setIsAdmin(d.user?.role === "SUPERADMIN"))
      .catch(() => setIsAdmin(false));
  }, []);




  const activeRange = useMemo(
    () => getRangeForPreset(dateFilter, customFrom, customTo),
    [dateFilter, customFrom, customTo],
  );

  useEffect(() => {
    const defaults = defaultExportRange(activeRange);
    setExportFrom(defaults.from);
    setExportTo(defaults.to);
  }, [activeRange]);

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    setError(null);

    try {
      const res = await fetch("/api/inquiries", { credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not load inquiries.");
        setInquiries([]);
        return;
      }
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const onFocus = () => load(true);
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [load]);

  const dateFiltered = useMemo(
    () => inquiries.filter((row) => inquiryInRange(row.createdAt, activeRange)),
    [inquiries, activeRange],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const byStatus =
      statusFilter === "all"
        ? dateFiltered
        : dateFiltered.filter((row) => (row.status ?? "pending").toLowerCase() === statusFilter);
    if (!q) return byStatus;
    return byStatus.filter((row) => {
      const haystack = [
        row.fullName,
        row.email,
        row.phone,
        row.message,
        row.source,
        row.checkInDate,
        row.checkOutDate,
        row.numberOfGuests,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [dateFiltered, query, statusFilter]);

  const statusCounts = useMemo(() => {
    const counts: Record<InquiryStatus, number> = { pending: 0, contacted: 0, interested: 0, booked: 0, closed: 0 };
    for (const row of dateFiltered) {
      const st = (row.status ?? "pending").toLowerCase() as InquiryStatus;
      if (st in counts) counts[st] += 1;
    }
    return counts;
  }, [dateFiltered]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const paginatedInquiries = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [query, dateFilter, customFrom, customTo, statusFilter]);



  const stats = useMemo(() => {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(startOfToday);
    startOfWeek.setDate(startOfWeek.getDate() - ((now.getDay() + 6) % 7));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    let today = 0;
    let week = 0;
    let month = 0;
    for (const row of inquiries) {
      if (!row.createdAt) continue;
      const d = new Date(row.createdAt);
      if (d >= startOfToday) today += 1;
      if (d >= startOfWeek) week += 1;
      if (d >= startOfMonth) month += 1;
    }
    return { total: inquiries.length, today, week, month, showing: dateFiltered.length };
  }, [inquiries, dateFiltered.length]);

  async function updateInquiryStatus(id: string, status: InquiryStatus) {
    setError(null);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not update inquiry status.");
        return;
      }
      setInquiries((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    } catch {
      setError("Could not update inquiry status.");
    }
  }

  async function removeInquiry(id: string, fullName: string) {
    const ok = window.confirm(`Delete inquiry from "${fullName}"? It will be removed from the dashboard. The record is kept in the database.`);
    if (!ok) return;

    setDeletingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE", credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not delete inquiry.");
        return;
      }
      if (expandedId === id) setExpandedId(null);
      await load(true);
    } finally {
      setDeletingId(null);
    }
  }


  const handleClearFilters = () => {
    setDateFilter("all");
    setStatusFilter("all");
    setCustomFrom("");
    setCustomTo("");
    setQuery("");
  };

  async function handleExport(format: "pdf" | "word") {
    if (!exportFrom || !exportTo) {
      setError("Please choose export from and to dates.");
      return;
    }
    if (exportFrom > exportTo) {
      setError("Export start date must be before end date.");
      return;
    }

    setExporting(format);
    setError(null);
    try {
      if (format === "pdf") {
        await exportInquiriesPdf(inquiries, exportFrom, exportTo);
      } else {
        await exportInquiriesWord(inquiries, exportFrom, exportTo);
      }
    } catch {
      setError(`Could not export ${format.toUpperCase()} report.`);
    } finally {
      setExporting(null);
    }
  }

  return (
    <div className="mx-auto space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#9a7b3a]">Booking manager</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1a1816] md:text-[2rem]">Inquiries</h1>
          <p className="mt-2 max-w-2xl font-sans text-[15px] leading-relaxed text-[#5c564c]">
            Filter by day, week, or month. Export a branded PDF or Word report for any date range.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="shrink-0 border-[#e5dcc8] bg-white font-sans text-[13px]"
          onClick={() => load(true)}
          disabled={refreshing}
        >
          {refreshing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
          Refresh
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard label="All inquiries" value={stats.total} tone="default" />
        <DashboardStatCard label="Today" value={stats.today} tone="amber" />
        <DashboardStatCard label="This week" value={stats.week} tone="emerald" />
        <DashboardStatCard label="This month" value={stats.month} tone="slate" />
      </div>





<div className="grid gap-4 md:grid-cols-2">

  {/* Filters - 50% */}
  <section className="rounded-2xl border border-[#ebe4dc] bg-white p-5 shadow-sm shadow-black/[0.04]">
    <div className="flex items-center justify-between">
      <h2 className="font-display text-xl font-semibold text-[#1a1816]">Filters</h2>
      <button
        type="button"
        onClick={handleClearFilters}
        className="text-[#7a6f62] hover:text-[#1a1816] text-sm font-medium flex items-center gap-1 transition-colors"
      >
        Clear Filters
      </button>
    </div>

    <p className="mt-1 font-sans text-[13px] text-[#6b655c]">
      Showing {filtered.length} of {stats.showing} inquiries
      {dateFilter !== "all" ? ` (${formatRangeLabel(activeRange)})` : ""}
      {statusFilter !== "all" ? ` · ${INQUIRY_STATUS_LABELS[statusFilter]}` : ""}
    </p>

    <div className="mt-4 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
      {/* Date Filter */}
      <div className="space-y-2">
        <Label className="font-sans text-[12px] uppercase tracking-wide text-[#7a6f62]">Date filter</Label>
        <Select value={dateFilter} onValueChange={(v) => setDateFilter(v as DateFilterPreset)}>
          <SelectTrigger className="border-[#ebe4dc] bg-[#faf8f5]">
            <SelectValue placeholder="Choose filter" />
          </SelectTrigger>
          <SelectContent>
            {FILTER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status Filter */}
      <div className="space-y-2">
        <Label className="font-sans text-[12px] uppercase tracking-wide text-[#7a6f62]">Status</Label>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as "all" | InquiryStatus)}>
          <SelectTrigger className="border-[#ebe4dc] bg-[#faf8f5]">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              All statuses ({dateFiltered.length})
            </SelectItem>
            {INQUIRY_STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label} ({statusCounts[opt.value]})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      </div>

      {/* Custom Date Range */}
      {dateFilter === "custom" && (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="filter-from" className="font-sans text-[12px] uppercase tracking-wide text-[#7a6f62]">From</Label>
            <Input
              id="filter-from"
              type="date"
              value={customFrom}
              onChange={(e) => setCustomFrom(e.target.value)}
              className="border-[#ebe4dc] bg-[#faf8f5]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="filter-to" className="font-sans text-[12px] uppercase tracking-wide text-[#7a6f62]">To</Label>
            <Input
              id="filter-to"
              type="date"
              value={customTo}
              onChange={(e) => setCustomTo(e.target.value)}
              className="border-[#ebe4dc] bg-[#faf8f5]"
            />
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9288]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, email, phone, message, source…"
          className="w-full rounded-xl border border-[#ebe4dc] bg-[#faf8f5] py-2.5 pl-10 pr-4 font-sans text-[14px] text-[#1a1816] outline-none ring-[#c9a55b]/30 placeholder:text-[#9a9288] focus:ring-2"
        />
      </div>
    </div>
  </section>

  {/* Export Report - 50% */}
  <section className="rounded-2xl border border-[#e5dcc8] bg-gradient-to-br from-white via-[#fffdfb] to-[#f7f1e8] p-5 shadow-sm flex flex-col">
    <h2 className="font-display text-xl font-semibold text-[#1a1816]">Export report</h2>
    <p className="mt-1 font-sans text-[13px] text-[#6b655c]">
      Download a branded Himalaya Villas report (PDF or Word)
    </p>

    <div className="mt-6 flex-1 grid gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="export-from" className="font-sans text-[12px] uppercase tracking-wide text-[#7a6f62]">From date</Label>
          <Input
            id="export-from"
            type="date"
            value={exportFrom}
            onChange={(e) => setExportFrom(e.target.value)}
            className="border-[#ebe4dc] bg-white"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="export-to" className="font-sans text-[12px] uppercase tracking-wide text-[#7a6f62]">To date</Label>
          <Input
            id="export-to"
            type="date"
            value={exportTo}
            onChange={(e) => setExportTo(e.target.value)}
            className="border-[#ebe4dc] bg-white"
          />
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
        <Button
          type="button"
          className="w-full bg-[#7a6129] font-sans text-[13px] hover:bg-[#6a5424]"
          disabled={exporting !== null}
          onClick={() => handleExport("pdf")}
        >
          {exporting === "pdf" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileDown className="mr-2 h-4 w-4" />}
          Export PDF
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full border-[#c9a55b]/40 bg-white font-sans text-[13px]"
          disabled={exporting !== null}
          onClick={() => handleExport("word")}
        >
          {exporting === "word" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
          Export Word
        </Button>
      </div>
    </div>
  </section>
</div>




















      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 font-sans text-[14px] text-rose-800">
          {error}
        </div>
      )}

     {loading ? (
  <div className="flex items-center justify-center gap-2 py-16 font-sans text-[14px] text-[#6b655c]">
    <Loader2 className="h-5 w-5 animate-spin text-[#9a7b3a]" />
    Loading inquiries…
  </div>
) : filtered.length === 0 ? (
  <div className="rounded-2xl border border-dashed border-[#e5dcc8] bg-white/60 px-6 py-14 text-center">
    <p className="font-display text-xl text-[#3d3830]">
      {query || dateFilter !== "all" || statusFilter !== "all" ? "No inquiries match your filters." : "No inquiries yet."}
    </p>
    <p className="mt-2 font-sans text-[14px] text-[#6b655c]">
      Try another date range or export period.
    </p>
  </div>
) : (
  <>
    <div className="space-y-3">
      {paginatedInquiries.map((row) => {
        const open = expandedId === row.id;
        return (
          <article
            key={row.id}
            className="overflow-hidden rounded-2xl border border-[#ebe4dc] bg-white shadow-sm shadow-black/[0.03]"
          >
            <div className="flex items-start gap-2 px-5 py-4">
              <button
                type="button"
                className="flex min-w-0 flex-1 items-start gap-4 text-left transition hover:opacity-90"
                onClick={() => setExpandedId(open ? null : row.id)}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-semibold text-[#1a1816]">{row.fullName}</h2>
                    <span className="rounded-full bg-[#f3eee4] px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wide text-[#7a6129]">
                      {formatSource(row.source)}
                    </span>
                    <span className={cn("rounded-full px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wide", getStatusBadgeClass(row.status))}>
                      {INQUIRY_STATUS_LABELS[(row.status ?? "pending").toLowerCase() as InquiryStatus]}
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-[13px] text-[#6b655c]">{formatWhen(row.createdAt)}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-sans text-[13px] text-[#5c564c]">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-[#9a7b3a]" />
                      {row.email}
                    </span>
                    {row.phone && (
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-[#9a7b3a]" />
                        {row.phone}
                      </span>
                    )}
                  </div>
                </div>
                <span className="mt-1 shrink-0 text-[#9a9288]">
                  {open ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </span>
              </button>
              {isAdmin && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="shrink-0 border-rose-200 text-rose-700 hover:bg-rose-50 hover:text-rose-800"
                disabled={deletingId === row.id}
                aria-label={`Delete inquiry from ${row.fullName}`}
                onClick={() => removeInquiry(row.id, row.fullName)}
              >
                {deletingId === row.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </Button>
              )}
            </div>

            {open && (
              <div className="border-t border-[#f0ebe3] bg-[#faf8f5]/80 px-5 py-4">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7a6f62]">
                    Update status
                  </span>
                  <Select
                    value={(row.status ?? "pending").toLowerCase()}
                    onValueChange={(value) => updateInquiryStatus(row.id, value as InquiryStatus)}
                  >
                    <SelectTrigger className="h-9 w-[180px] border-[#ebe4dc] bg-white font-sans text-[13px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      {INQUIRY_STATUS_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <dl className="grid gap-3 font-sans text-[13px] sm:grid-cols-2">
                  {row.checkInDate && (
                    <div>
                      <dt className="font-semibold text-[#7a6f62]">Check-in</dt>
                      <dd className="mt-0.5 text-[#3d3830]">{row.checkInDate}</dd>
                    </div>
                  )}
                  {row.checkOutDate && (
                    <div>
                      <dt className="font-semibold text-[#7a6f62]">Check-out</dt>
                      <dd className="mt-0.5 text-[#3d3830]">{row.checkOutDate}</dd>
                    </div>
                  )}
                  {row.numberOfGuests && (
                    <div>
                      <dt className="font-semibold text-[#7a6f62]">Guests</dt>
                      <dd className="mt-0.5 text-[#3d3830]">{row.numberOfGuests}</dd>
                    </div>
                  )}
                </dl>
                {row.message && (
                  <div className="mt-4">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7a6f62]">
                      Message
                    </p>
                    <p className={cn("mt-2 whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-[#3d3830]")}>
                      {row.message}
                    </p>
                  </div>
                )}
              </div>
            )}
          </article>
        );
      })}
    </div>

    {/* Pagination */}
    {totalPages > 1 && (
      <div className="flex items-center justify-between mt-8 px-1">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="border-[#ebe4dc] hover:bg-[#f8f4eb]"
        >
          Previous
        </Button>

        <div className="font-sans text-sm text-[#6b655c]">
          Page <span className="font-medium text-[#1a1816]">{currentPage}</span> of {totalPages}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="border-[#ebe4dc] hover:bg-[#f8f4eb]"
        >
          Next
        </Button>
      </div>
    )}
  </>
)}
    </div>
  );
}
