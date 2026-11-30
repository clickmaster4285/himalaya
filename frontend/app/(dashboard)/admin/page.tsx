"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Banknote,
  Building2,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Mail,
  MessageSquare,
  MousePointerClick,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { useDashboardBookings, type DashboardBooking } from "@/components/dashboard/use-dashboard-bookings";
import type { SafeUser } from "@/lib/user-public";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

/* ─────────────────────────── Types & constants ─────────────────────────── */

const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"] as const;
type BookingStatus = (typeof BOOKING_STATUSES)[number];

const STATUS_META: Record<BookingStatus, { label: string; dot: string; badge: string; bar: string }> = {
  PENDING: { label: "Pending", dot: "bg-amber-500", badge: "bg-amber-50 text-amber-800 ring-amber-200", bar: "bg-amber-500" },
  CONFIRMED: { label: "Confirmed", dot: "bg-emerald-600", badge: "bg-emerald-50 text-emerald-800 ring-emerald-200", bar: "bg-emerald-600" },
  COMPLETED: { label: "Completed", dot: "bg-slate-500", badge: "bg-slate-100 text-slate-700 ring-slate-200", bar: "bg-slate-500" },
  CANCELLED: { label: "Cancelled", dot: "bg-rose-600", badge: "bg-rose-50 text-rose-800 ring-rose-200", bar: "bg-rose-600" },
};

type InquiryRow = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  source: string | null;
  status: string | null;
  createdAt: string | null;
};

type ActivityRow = {
  _id: string;
  eventType: string;
  page: string | null;
  elementText: string | null;
  sessionId: string;
  createdAt: string;
};

/** Chart series colors — validated colorblind-safe pair on white. */
const SERIES = {
  bookings: { label: "Bookings", color: "#b07d2b" },
  inquiries: { label: "Inquiries", color: "#3d6fc4" },
} as const;

const TREND_DAYS = 14;
const REGISTER_PAGE_SIZE = 10;

/* ─────────────────────────────── Helpers ─────────────────────────────── */

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function dayKey(d: Date) {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function timeAgo(iso: string | null) {
  if (!iso) return "—";
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.round(diff / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min}m ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.round(hr / 24);
  if (day < 30) return `${day}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function humanize(value: string | null | undefined, fallback = "—") {
  if (!value) return fallback;
  return value
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function formatPkr(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1)}K`;
  return n.toLocaleString();
}

function guestName(b: DashboardBooking) {
  const fromGuest = [b.guestFirstName, b.guestLastName].filter(Boolean).join(" ");
  return b.user?.fullName || fromGuest || "Guest";
}

function guestEmail(b: DashboardBooking) {
  return b.user?.email || b.guestContactEmail || "";
}

/* ─────────────────────────────── Page ─────────────────────────────── */

export default function SuperadminDashboardPage() {
  const { bookings, stats, loading, error, reload } = useDashboardBookings();
  const [me, setMe] = useState<SafeUser | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [userCount, setUserCount] = useState<number | null>(null);
  const [villaCount, setVillaCount] = useState<number | null>(null);

  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(true);
  const [activities, setActivities] = useState<ActivityRow[]>([]);
  const [activityTotal, setActivityTotal] = useState(0);
  const [activitiesLoading, setActivitiesLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | BookingStatus>("ALL");
  const [page, setPage] = useState(1);

  /* ── Data loading ── */

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => setMe(d.user ?? null))
      .catch(() => setMe(null));
  }, []);

  const loadSide = useCallback(async () => {
    const [uRes, vRes, iRes, aRes] = await Promise.all([
      fetch("/api/admin/users", { credentials: "include" }).catch(() => null),
      fetch("/api/admin/villas", { credentials: "include" }).catch(() => null),
      fetch("/api/inquiries", { credentials: "include" }).catch(() => null),
      fetch("/api/activities?limit=500", { credentials: "include" }).catch(() => null),
    ]);
    const [uData, vData, iData, aData] = await Promise.all(
      [uRes, vRes, iRes, aRes].map((r) => (r ? r.json().catch(() => ({})) : Promise.resolve({}))),
    );
    setUserCount(uRes?.ok && Array.isArray(uData.users) ? uData.users.length : null);
    setVillaCount(vRes?.ok && Array.isArray(vData.villas) ? vData.villas.length : null);
    setInquiries(iRes?.ok && Array.isArray(iData.inquiries) ? iData.inquiries : []);
    const acts: ActivityRow[] = aRes?.ok && Array.isArray(aData.data) ? aData.data : [];
    setActivities(acts);
    setActivityTotal(typeof aData.pagination?.total === "number" ? aData.pagination.total : acts.length);
    setInquiriesLoading(false);
    setActivitiesLoading(false);
  }, []);

  useEffect(() => {
    loadSide();
  }, [loadSide]);

  async function refreshAll() {
    setRefreshing(true);
    try {
      await Promise.all([reload(), loadSide()]);
    } finally {
      setRefreshing(false);
    }
  }

  /* ── Booking actions ── */

  async function updateStatus(id: string, status: BookingStatus) {
    setBusyId(id);
    setActionError(null);
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setActionError(typeof data.error === "string" ? data.error : "Could not update booking status.");
        return;
      }
      await reload();
    } finally {
      setBusyId(null);
    }
  }

  async function deleteBooking(id: string, reference: string) {
    const ok = window.confirm(
      `Delete booking ${reference}? Its expenses will be deleted too. This cannot be undone.`,
    );
    if (!ok) return;
    setBusyId(id);
    setActionError(null);
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE", credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setActionError(typeof data.error === "string" ? data.error : "Could not delete booking.");
        return;
      }
      await reload();
    } finally {
      setBusyId(null);
    }
  }

  /* ── Derived metrics ── */

  const today = useMemo(() => startOfDay(new Date()), []);
  const weekAgo = useMemo(() => new Date(today.getTime() - 6 * 86400000), [today]);

  const inquiryStats = useMemo(() => {
    let todayCount = 0;
    let week = 0;
    let pending = 0;
    for (const q of inquiries) {
      if ((q.status ?? "pending").toLowerCase() === "pending") pending += 1;
      if (!q.createdAt) continue;
      const d = new Date(q.createdAt);
      if (d >= today) todayCount += 1;
      if (d >= weekAgo) week += 1;
    }
    return { total: inquiries.length, today: todayCount, week, pending };
  }, [inquiries, today, weekAgo]);

  const activityStats = useMemo(() => {
    const week = activities.filter((a) => new Date(a.createdAt) >= weekAgo);
    const sessions = new Set(week.map((a) => a.sessionId)).size;
    const byEvent = new Map<string, number>();
    const byPage = new Map<string, number>();
    for (const a of week) {
      byEvent.set(a.eventType, (byEvent.get(a.eventType) ?? 0) + 1);
      const p = a.page || "/";
      byPage.set(p, (byPage.get(p) ?? 0) + 1);
    }
    const sortDesc = (m: Map<string, number>) => [...m.entries()].sort((x, y) => y[1] - x[1]).slice(0, 5);
    return { week: week.length, sessions, topEvents: sortDesc(byEvent), topPages: sortDesc(byPage) };
  }, [activities, weekAgo]);

  const bookingsThisWeek = useMemo(
    () => bookings.filter((b) => new Date(b.createdAt ?? b.bookingDate) >= weekAgo).length,
    [bookings, weekAgo],
  );

  const trend = useMemo(() => {
    const days: { key: string; date: Date; bookings: number; inquiries: number }[] = [];
    for (let i = TREND_DAYS - 1; i >= 0; i -= 1) {
      const date = new Date(today.getTime() - i * 86400000);
      days.push({ key: dayKey(date), date, bookings: 0, inquiries: 0 });
    }
    const index = new Map(days.map((d, i) => [d.key, i]));
    // Bookings are bucketed by when they were placed (createdAt), not the stay date.
    for (const b of bookings) {
      const i = index.get(dayKey(new Date(b.createdAt ?? b.bookingDate)));
      if (i !== undefined) days[i].bookings += 1;
    }
    for (const q of inquiries) {
      if (!q.createdAt) continue;
      const i = index.get(dayKey(new Date(q.createdAt)));
      if (i !== undefined) days[i].inquiries += 1;
    }
    return days;
  }, [bookings, inquiries, today]);

  const filteredBookings = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "ALL" && b.status !== statusFilter) return false;
      if (!q) return true;
      return [b.reference, b.experienceType, b.packageName, guestName(b), guestEmail(b), b.guestPhone, b.villaSlug]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [bookings, query, statusFilter]);

  useEffect(() => setPage(1), [query, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredBookings.length / REGISTER_PAGE_SIZE));
  const pagedBookings = filteredBookings.slice((page - 1) * REGISTER_PAGE_SIZE, page * REGISTER_PAGE_SIZE);

  const name = me?.fullName?.split(/\s+/)[0] ?? "Admin";
  const todayLabel = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  /* ── Render ── */

  return (
    <div className="mx-auto max-w-full space-y-6 pb-8">
      {/* Header */}
      <header className="relative overflow-hidden rounded-3xl border border-[#2a241c] bg-gradient-to-br from-[#1c1916] via-[#231d18] to-[#181510] px-6 py-7 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)] md:px-8">
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#c9a55b]/15 blur-3xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#d4b87a]">{todayLabel}</p>
            <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#fdf9f3] md:text-[2.1rem]">
              Good to see you, {name}
            </h1>
            <p className="mt-2 max-w-xl font-sans text-[14px] leading-relaxed text-[#c4b8a8]">
              Bookings, guest inquiries and website activity in one place.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={refreshAll}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 font-sans text-[13px] font-semibold text-[#f0ebe4] transition hover:bg-white/10 disabled:opacity-60"
            >
              <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} aria-hidden />
              Refresh
            </button>
            <Link
              href="/admin/villas/new"
              className="inline-flex items-center gap-2 rounded-xl bg-[#c9a55b] px-4 py-2.5 font-sans text-[13px] font-semibold text-[#1c1916] transition hover:bg-[#d4b46e]"
            >
              <Plus className="h-4 w-4" strokeWidth={2.25} aria-hidden />
              Add villa
            </Link>
          </div>
        </div>
      </header>

      {(error || actionError) && (
        <p className="rounded-2xl border border-red-200/90 bg-red-50 px-5 py-3.5 font-sans text-sm font-medium text-red-800 shadow-sm">
          {actionError ?? error}
        </p>
      )}

      {/* KPI row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key metrics">
        <KpiCard
          icon={<Banknote className="h-5 w-5" strokeWidth={1.75} />}
          label="Booking volume"
          value={loading ? null : `PKR ${formatPkr(stats.volume)}`}
          sub={loading ? "" : `${stats.uniqueGuests} unique guest${stats.uniqueGuests === 1 ? "" : "s"}`}
        />
        <KpiCard
          icon={<CalendarCheck className="h-5 w-5" strokeWidth={1.75} />}
          label="Bookings"
          value={loading ? null : stats.total.toLocaleString()}
          sub={loading ? "" : `${stats.pending} pending · ${bookingsThisWeek} new in 7 days`}
          href="#master-bookings"
          accent={stats.pending > 0 ? "amber" : undefined}
        />
        <KpiCard
          icon={<MessageSquare className="h-5 w-5" strokeWidth={1.75} />}
          label="Inquiries"
          value={inquiriesLoading ? null : inquiryStats.total.toLocaleString()}
          sub={inquiriesLoading ? "" : `${inquiryStats.pending} awaiting reply · ${inquiryStats.week} this week`}
          href="/admin/inquiries"
          accent={inquiryStats.pending > 0 ? "amber" : undefined}
        />
        <KpiCard
          icon={<MousePointerClick className="h-5 w-5" strokeWidth={1.75} />}
          label="Site activity (7 days)"
          value={activitiesLoading ? null : activityStats.week.toLocaleString()}
          sub={
            activitiesLoading
              ? ""
              : `${activityStats.sessions} session${activityStats.sessions === 1 ? "" : "s"} · ${activityTotal.toLocaleString()} all-time`
          }
          href="/admin/activity-tracking"
        />
      </section>

      {/* Trend + status */}
      <section className="grid gap-4 lg:grid-cols-3">
        <Panel
          className="lg:col-span-2"
          title="Bookings & inquiries"
          subtitle={`Daily count, last ${TREND_DAYS} days`}
          action={
            <div className="flex items-center gap-4 font-sans text-[12px] text-[#5c564c]">
              {Object.values(SERIES).map((s) => (
                <span key={s.label} className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden />
                  {s.label}
                </span>
              ))}
            </div>
          }
        >
          {loading || inquiriesLoading ? <PanelLoader /> : <TrendChart days={trend} />}
        </Panel>

        <Panel title="Booking status" subtitle={`${stats.total} total`}>
          {loading ? (
            <PanelLoader />
          ) : (
            <StatusBreakdown
              total={stats.total}
              counts={{
                PENDING: stats.pending,
                CONFIRMED: stats.confirmed,
                COMPLETED: stats.completed,
                CANCELLED: stats.cancelled,
              }}
            />
          )}
        </Panel>
      </section>

      {/* Inquiries + activity */}
      <section className="grid gap-4 lg:grid-cols-2">
        <Panel
          title="Latest inquiries"
          subtitle={`${inquiryStats.today} today`}
          action={<PanelLink href="/admin/inquiries">View all</PanelLink>}
          flush
        >
          {inquiriesLoading ? (
            <PanelLoader />
          ) : inquiries.length === 0 ? (
            <EmptyState text="No inquiries yet." />
          ) : (
            <ul className="divide-y divide-[#f2ece4]">
              {inquiries.slice(0, 6).map((q) => (
                <li key={q.id} className="flex items-center gap-3 px-5 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f3eee4] font-sans text-[13px] font-semibold text-[#7a6129]">
                    {q.fullName?.charAt(0).toUpperCase() || "?"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-sans text-[14px] font-semibold text-[#1a1816]">{q.fullName}</p>
                    <p className="flex items-center gap-1.5 truncate font-sans text-[12px] text-[#7a7168]">
                      <Mail className="h-3 w-3 shrink-0" aria-hidden />
                      <span className="truncate">{q.email}</span>
                      <span aria-hidden>·</span>
                      <span className="shrink-0">{humanize(q.source, "Website")}</span>
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <InquiryBadge status={q.status} />
                    <span className="font-sans text-[11px] text-[#9a9288]">{timeAgo(q.createdAt)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title="Recent site activity"
          subtitle="What visitors are clicking"
          action={<PanelLink href="/admin/activity-tracking">View all</PanelLink>}
          flush
        >
          {activitiesLoading ? (
            <PanelLoader />
          ) : activities.length === 0 ? (
            <EmptyState text="No activity recorded yet." />
          ) : (
            <div className="grid sm:grid-cols-5">
              <ul className="divide-y divide-[#f2ece4] sm:col-span-3 sm:border-r sm:border-[#f2ece4]">
                {activities.slice(0, 6).map((a) => (
                  <li key={a._id} className="flex items-start gap-3 px-5 py-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eef2fa] text-[#3d6fc4]">
                      <Activity className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-sans text-[13px] font-semibold text-[#1a1816]">
                        {humanize(a.eventType)}
                      </p>
                      <p className="truncate font-sans text-[12px] text-[#7a7168]" title={a.page ?? undefined}>
                        {a.elementText ? `“${a.elementText}” on ` : ""}
                        {a.page || "/"}
                      </p>
                    </div>
                    <span className="shrink-0 font-sans text-[11px] text-[#9a9288]">{timeAgo(a.createdAt)}</span>
                  </li>
                ))}
              </ul>
              <div className="space-y-5 px-5 py-4 sm:col-span-2">
                <TopList title="Top events · 7 days" rows={activityStats.topEvents.map(([k, v]) => [humanize(k), v])} />
                <TopList title="Top pages · 7 days" rows={activityStats.topPages} mono />
              </div>
            </div>
          )}
        </Panel>
      </section>

      {/* Shortcuts */}
      <section className="grid gap-4 sm:grid-cols-3">
        <Shortcut
          href="/admin/users"
          icon={<Users className="h-5 w-5" strokeWidth={1.75} />}
          title="Users & roles"
          text={userCount === null ? "Manage guests, managers and admins" : `${userCount} account${userCount === 1 ? "" : "s"}`}
        />
        <Shortcut
          href="/admin/villas"
          icon={<Building2 className="h-5 w-5" strokeWidth={1.75} />}
          title="Villas"
          text={villaCount === null ? "List & publish on the site" : `${villaCount} villa${villaCount === 1 ? "" : "s"} listed`}
        />
        <Shortcut
          href="/admin/expenses"
          icon={<Banknote className="h-5 w-5" strokeWidth={1.75} />}
          title="Expenses"
          text="Extras and charges per booking"
        />
      </section>

      {/* Master register */}
      <section
        id="master-bookings"
        className="scroll-mt-8 overflow-hidden rounded-2xl border border-[#e8e0d4] bg-white shadow-[0_1px_2px_rgba(28,22,16,0.04),0_12px_32px_-20px_rgba(28,22,16,0.18)]"
      >
        <div className="flex flex-col gap-4 border-b border-[#f0ebe4] px-5 py-5 md:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight text-[#1a1816]">All bookings</h2>
            <p className="mt-0.5 font-sans text-[13px] text-[#7a7168]">
              {filteredBookings.length} of {bookings.length} · change status or delete any booking
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex rounded-xl bg-[#f5f1ea] p-1" role="tablist" aria-label="Filter by status">
              {(["ALL", ...BOOKING_STATUSES] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === s}
                  onClick={() => setStatusFilter(s)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 font-sans text-[12px] font-semibold transition",
                    statusFilter === s ? "bg-white text-[#1a1816] shadow-sm" : "text-[#7a7168] hover:text-[#1a1816]",
                  )}
                >
                  {s === "ALL" ? "All" : STATUS_META[s].label}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9288]" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ref, guest, package…"
                aria-label="Search bookings"
                className="w-full rounded-xl border border-[#ebe4dc] bg-[#faf8f5] py-2 pl-9 pr-3 font-sans text-[13px] text-[#1a1816] outline-none placeholder:text-[#9a9288] focus:ring-2 focus:ring-[#c9a55b]/30 sm:w-64"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <PanelLoader />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead className="border-b border-[#f0ebe4] bg-[#faf8f5] font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7a7168]">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Reference</th>
                    <th className="px-5 py-3 font-semibold">Guest</th>
                    <th className="px-5 py-3 font-semibold">Experience</th>
                    <th className="px-5 py-3 font-semibold">Dates</th>
                    <th className="px-5 py-3 text-right font-semibold">Amount</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 text-right font-semibold">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="font-sans">
                  {pagedBookings.map((b) => {
                    const status = (BOOKING_STATUSES as readonly string[]).includes(b.status)
                      ? (b.status as BookingStatus)
                      : "PENDING";
                    return (
                      <tr key={b.id} className="border-t border-[#f4efe8] transition-colors hover:bg-[#fdfaf6]">
                        <td className="whitespace-nowrap px-5 py-3.5 font-mono text-[12px] text-[#5c564c]">{b.reference}</td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#1a1816]">{guestName(b)}</div>
                          <div className="text-[12px] text-[#7a7168]">{guestEmail(b)}</div>
                        </td>
                        <td className="max-w-[240px] px-5 py-3.5">
                          <div className="truncate text-[#1a1816]" title={b.experienceType}>
                            {b.experienceType}
                          </div>
                          <div className="truncate text-[12px] text-[#7a7168]" title={b.packageName}>
                            {b.packageName}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[#3d3830]">
                          {new Date(b.bookingDate).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                          {b.checkOutDate && (
                            <span className="block text-[12px] text-[#7a7168]">
                              to {new Date(b.checkOutDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                            </span>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold tabular-nums text-[#1a1816]">
                          PKR {b.totalAmount.toLocaleString()}
                        </td>
                        <td className="px-5 py-3.5">
                          <Select
                            value={status}
                            disabled={busyId === b.id}
                            onValueChange={(v) => updateStatus(b.id, v as BookingStatus)}
                          >
                            <SelectTrigger
                              aria-label={`Status for ${b.reference}`}
                              className={cn(
                                "h-8 w-[136px] rounded-full border-0 px-3 text-[12px] font-semibold ring-1 ring-inset focus:ring-2 focus:ring-[#c9a55b]/40",
                                STATUS_META[status].badge,
                              )}
                            >
                              <span className="flex items-center gap-1.5">
                                <span className={cn("h-1.5 w-1.5 rounded-full", STATUS_META[status].dot)} aria-hidden />
                                <SelectValue />
                              </span>
                            </SelectTrigger>
                            <SelectContent className="border-[#e5dcc8]">
                              {BOOKING_STATUSES.map((s) => (
                                <SelectItem key={s} value={s} className="text-xs font-medium">
                                  {STATUS_META[s].label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            disabled={busyId === b.id}
                            onClick={() => deleteBooking(b.id, b.reference)}
                            aria-label={`Delete booking ${b.reference}`}
                            title="Delete booking"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#9a9288] transition hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
                          >
                            {busyId === b.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                            ) : (
                              <Trash2 className="h-4 w-4" aria-hidden />
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredBookings.length === 0 && (
                <EmptyState
                  text={bookings.length === 0 ? "No bookings yet." : "No bookings match your filters."}
                />
              )}
            </div>

            {pageCount > 1 && (
              <div className="flex items-center justify-between border-t border-[#f0ebe4] px-5 py-3 font-sans text-[13px] text-[#7a7168]">
                <span>
                  Page <span className="font-semibold text-[#1a1816]">{page}</span> of {pageCount}
                </span>
                <div className="flex gap-1.5">
                  <PagerButton disabled={page === 1} onClick={() => setPage((p) => p - 1)} label="Previous page">
                    <ChevronLeft className="h-4 w-4" aria-hidden />
                  </PagerButton>
                  <PagerButton disabled={page === pageCount} onClick={() => setPage((p) => p + 1)} label="Next page">
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </PagerButton>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

/* ─────────────────────────── Building blocks ─────────────────────────── */

function KpiCard({
  icon,
  label,
  value,
  sub,
  href,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | null;
  sub: string;
  href?: string;
  accent?: "amber";
}) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1c1916] text-[#e8dfd0]">{icon}</span>
        {href && (
          <ArrowUpRight
            className="h-4 w-4 text-[#b8ad9f] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9a7b3a]"
            aria-hidden
          />
        )}
      </div>
      <p className="mt-4 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7a7168]">{label}</p>
      {value === null ? (
        <div className="mt-2 h-8 w-24 animate-pulse rounded-md bg-[#f0ebe4]" />
      ) : (
        <p className="mt-1 font-display text-[1.9rem] font-semibold leading-tight tracking-tight tabular-nums text-[#1a1816]">
          {value}
        </p>
      )}
      <p className={cn("mt-1 font-sans text-[12px]", accent === "amber" ? "text-amber-800" : "text-[#7a7168]")}>{sub || " "}</p>
    </>
  );
  const cls =
    "group block rounded-2xl border border-[#e8e0d4] bg-white p-5 shadow-[0_1px_2px_rgba(28,22,16,0.04)] transition";
  return href ? (
    <Link href={href} className={cn(cls, "hover:border-[#c9a55b]/50 hover:shadow-md")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function Panel({
  title,
  subtitle,
  action,
  children,
  className,
  flush,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  flush?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-[#e8e0d4] bg-white shadow-[0_1px_2px_rgba(28,22,16,0.04)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ebe4] px-5 py-4">
        <div>
          <h2 className="font-display text-[1.1rem] font-semibold tracking-tight text-[#1a1816]">{title}</h2>
          {subtitle && <p className="font-sans text-[12px] text-[#7a7168]">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className={cn("flex-1", !flush && "p-5")}>{children}</div>
    </div>
  );
}

function PanelLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 font-sans text-[12px] font-semibold text-[#9a7b3a] hover:text-[#7a6129] hover:underline"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
    </Link>
  );
}

function PanelLoader() {
  return (
    <div className="flex items-center justify-center gap-2 py-14 font-sans text-[13px] text-[#7a7168]">
      <Loader2 className="h-4 w-4 animate-spin text-[#c9a55b]" aria-hidden />
      Loading…
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return <p className="px-6 py-14 text-center font-sans text-[14px] text-[#7a7168]">{text}</p>;
}

function Shortcut({ href, icon, title, text }: { href: string; icon: React.ReactNode; title: string; text: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-[#e8e0d4] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(28,22,16,0.04)] transition hover:border-[#c9a55b]/50 hover:shadow-md"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3eee4] text-[#7a6129]">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="font-sans text-[14px] font-semibold text-[#1a1816]">{title}</p>
        <p className="truncate font-sans text-[12px] text-[#7a7168]">{text}</p>
      </div>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#b8ad9f] transition group-hover:text-[#9a7b3a]" aria-hidden />
    </Link>
  );
}

function PagerButton({
  disabled,
  onClick,
  label,
  children,
}: {
  disabled: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e8e0d4] bg-white text-[#3d3830] transition hover:bg-[#faf8f5] disabled:opacity-40"
    >
      {children}
    </button>
  );
}

const INQUIRY_BADGE: Record<string, string> = {
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  contacted: "bg-sky-50 text-sky-800 ring-sky-200",
  interested: "bg-violet-50 text-violet-800 ring-violet-200",
  booked: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  closed: "bg-slate-100 text-slate-700 ring-slate-200",
};

function InquiryBadge({ status }: { status: string | null }) {
  const s = (status ?? "pending").toLowerCase();
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wide ring-1 ring-inset",
        INQUIRY_BADGE[s] ?? INQUIRY_BADGE.pending,
      )}
    >
      {humanize(s)}
    </span>
  );
}

function TopList({ title, rows, mono }: { title: string; rows: Array<[string, number]>; mono?: boolean }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <div>
      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7a7168]">{title}</p>
      {rows.length === 0 ? (
        <p className="mt-2 font-sans text-[12px] text-[#9a9288]">Nothing this week.</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {rows.map(([label, count]) => (
            <li key={label}>
              <div className="flex items-center justify-between gap-2 font-sans text-[12px]">
                <span className={cn("truncate text-[#3d3830]", mono && "font-mono text-[11px]")} title={label}>
                  {label}
                </span>
                <span className="shrink-0 font-semibold tabular-nums text-[#1a1816]">{count}</span>
              </div>
              <div className="mt-1 h-1 rounded-full bg-[#f2ece4]">
                <div className="h-1 rounded-full bg-[#3d6fc4]" style={{ width: `${(count / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatusBreakdown({ total, counts }: { total: number; counts: Record<BookingStatus, number> }) {
  const order: BookingStatus[] = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];
  return (
    <div className="space-y-5">
      <div className="flex h-3 gap-[2px] overflow-hidden rounded-full bg-[#f2ece4]" aria-hidden>
        {total > 0 &&
          order
            .filter((s) => counts[s] > 0)
            .map((s) => (
              <div key={s} className={cn("h-full", STATUS_META[s].bar)} style={{ width: `${(counts[s] / total) * 100}%` }} />
            ))}
      </div>
      <ul className="space-y-3">
        {order.map((s) => {
          const pct = total > 0 ? Math.round((counts[s] / total) * 100) : 0;
          return (
            <li key={s} className="flex items-center justify-between font-sans text-[13px]">
              <span className="flex items-center gap-2 text-[#3d3830]">
                <span className={cn("h-2.5 w-2.5 rounded-sm", STATUS_META[s].dot)} aria-hidden />
                {STATUS_META[s].label}
              </span>
              <span className="tabular-nums">
                <span className="font-semibold text-[#1a1816]">{counts[s]}</span>
                <span className="ml-2 inline-block w-9 text-right text-[#9a9288]">{pct}%</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TrendChart({ days }: { days: Array<{ key: string; date: Date; bookings: number; inquiries: number }> }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...days.flatMap((d) => [d.bookings, d.inquiries]));
  // Round the axis max up to a friendly number.
  const step = max <= 4 ? 1 : max <= 10 ? 2 : max <= 25 ? 5 : Math.ceil(max / 5 / 5) * 5;
  const axisMax = Math.ceil(max / step) * step;
  const ticks = Array.from({ length: axisMax / step + 1 }, (_, i) => i * step);
  const totalB = days.reduce((s, d) => s + d.bookings, 0);
  const totalI = days.reduce((s, d) => s + d.inquiries, 0);
  const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });

  return (
    <div>
      <div className="mb-4 flex gap-8 font-sans">
        <div>
          <p className="text-[12px] text-[#7a7168]">Bookings</p>
          <p className="font-display text-2xl font-semibold tabular-nums text-[#1a1816]">{totalB}</p>
        </div>
        <div>
          <p className="text-[12px] text-[#7a7168]">Inquiries</p>
          <p className="font-display text-2xl font-semibold tabular-nums text-[#1a1816]">{totalI}</p>
        </div>
      </div>

      <div className="relative flex h-52 gap-2">
        {/* Y axis */}
        <div className="relative w-6 shrink-0 font-sans text-[10px] tabular-nums text-[#9a9288]">
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(t / axisMax) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>

        <div className="relative flex-1">
          {/* Grid */}
          {ticks.map((t) => (
            <div
              key={t}
              className={cn("absolute inset-x-0 border-t", t === 0 ? "border-[#d9d0c4]" : "border-dashed border-[#f0ebe4]")}
              style={{ bottom: `${(t / axisMax) * 100}%` }}
              aria-hidden
            />
          ))}

          {/* Bars */}
          <div className="absolute inset-0 flex" role="img" aria-label={`Daily bookings and inquiries for the last ${days.length} days`}>
            {days.map((d, i) => (
              <div
                key={d.key}
                className={cn("relative flex flex-1 items-end justify-center gap-[2px] px-[3px]", hover === i && "bg-[#faf6ef]")}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                {(["bookings", "inquiries"] as const).map((k) => (
                  <div
                    key={k}
                    className="w-full max-w-[14px] rounded-t-[4px]"
                    style={{
                      height: `${(d[k] / axisMax) * 100}%`,
                      minHeight: d[k] > 0 ? 2 : 0,
                      backgroundColor: SERIES[k].color,
                    }}
                  />
                ))}

                {hover === i && (
                  <div
                    className={cn(
                      "pointer-events-none absolute bottom-full z-10 mb-2 w-max rounded-lg border border-[#e8e0d4] bg-white px-3 py-2 font-sans text-[12px] shadow-lg",
                      i > days.length - 4 ? "right-0" : i < 3 ? "left-0" : "left-1/2 -translate-x-1/2",
                    )}
                  >
                    <p className="mb-1 font-semibold text-[#1a1816]">
                      {d.date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
                    </p>
                    {(["bookings", "inquiries"] as const).map((k) => (
                      <p key={k} className="flex items-center justify-between gap-4 text-[#5c564c]">
                        <span className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: SERIES[k].color }} />
                          {SERIES[k].label}
                        </span>
                        <span className="font-semibold tabular-nums text-[#1a1816]">{d[k]}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* X axis */}
      <div className="ml-8 mt-2 flex font-sans text-[10px] text-[#9a9288]">
        {days.map((d, i) => (
          <span key={d.key} className="flex-1 text-center">
            {i % 2 === (days.length - 1) % 2 ? fmt(d.date) : ""}
          </span>
        ))}
      </div>

      {/* Table view for screen readers */}
      <table className="sr-only">
        <caption>Daily bookings and inquiries</caption>
        <thead>
          <tr>
            <th>Date</th>
            <th>Bookings</th>
            <th>Inquiries</th>
          </tr>
        </thead>
        <tbody>
          {days.map((d) => (
            <tr key={d.key}>
              <td>{fmt(d.date)}</td>
              <td>{d.bookings}</td>
              <td>{d.inquiries}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
