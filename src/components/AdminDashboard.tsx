"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

type EnquiryStatus = "new" | "in_store" | "in_care" | "ready" | "completed";

type Enquiry = {
  id: number;
  customer_name: string;
  phone: string | null;
  branch_id: string;
  service_name: string;
  note: string | null;
  status: EnquiryStatus;
  admin_notes: string;
  created_at: string;
};

const BRANCH_LABELS: Record<string, string> = {
  "jaipur-pratap-nagar": "Jaipur — Pratap Nagar",
  "alwar-reni": "Alwar — Reni (Main)",
  "alwar-ambedkar-nagar": "Alwar — Ambedkar Nagar",
};

const STATUS_META: Record<
  EnquiryStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: "New Enquiry",
    badgeClass: "border-[#C7D5BD] bg-[#EEF3EA] text-[#294B38]",
  },
  in_store: {
    label: "Received in Store",
    badgeClass: "border-[#D7CFBA] bg-[#F6F3EA] text-[#6A5A2F]",
  },
  in_care: {
    label: "In Progress",
    badgeClass: "border-[#C4D3D9] bg-[#EDF3F6] text-[#2D5160]",
  },
  ready: {
    label: "Ready in Store",
    badgeClass: "border-[#9CB79A] bg-[#294B38] text-[#FAF9F6]",
  },
  completed: {
    label: "Completed",
    badgeClass: "border-[#DDE2D7] bg-[#F3F4F1] text-[#68736A]",
  },
};

const STATUS_ORDER: EnquiryStatus[] = [
  "new",
  "in_store",
  "in_care",
  "ready",
  "completed",
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getWhatsAppReplyUrl(
  phone: string,
  customerName: string,
  status: EnquiryStatus
) {
  const digits = phone.replace(/\D/g, "");
  const internationalNumber = digits.length === 10 ? `91${digits}` : digits;
  const statusText = STATUS_META[status].label;
  const message = `Hello ${customerName}, update from Fresh Fold: your enquiry/garment status is now "${statusText}".`;
  return `https://wa.me/${internationalNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export default function AdminDashboard() {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Data state
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);
  const [savedNoteId, setSavedNoteId] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // Filters
  const [branchFilter, setBranchFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const loadAdminData = useCallback(async (activeSession: Session) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setCheckingRole(true);
    setActionError(null);

    const { data: adminRow, error: roleError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", activeSession.user.id)
      .maybeSingle();

    if (roleError || !adminRow) {
      setIsAdmin(false);
      setEnquiries([]);
      setCheckingRole(false);
      return;
    }

    setIsAdmin(true);
    setCheckingRole(false);
    setLoadingData(true);

    const { data, error } = await supabase
      .from("enquiries")
      .select(
        "id, customer_name, phone, branch_id, service_name, note, status, admin_notes, created_at"
      )
      .order("created_at", { ascending: false });

    if (error) {
      setActionError("Could not load enquiries. Please try refreshing.");
    } else {
      const rows = (data ?? []) as Enquiry[];
      setEnquiries(rows);
      const nextDrafts: Record<number, string> = {};
      for (const row of rows) {
        nextDrafts[row.id] = row.admin_notes ?? "";
      }
      setNoteDrafts(nextDrafts);
    }

    setLoadingData(false);
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setAuthReady(true);
      if (data.session) {
        void loadAdminData(data.session);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (!mounted) return;
        setSession(nextSession);
        if (nextSession) {
          void loadAdminData(nextSession);
        } else {
          setIsAdmin(false);
          setEnquiries([]);
          setNoteDrafts({});
        }
      }
    );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [loadAdminData]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setLoggingIn(true);
    setLoginError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setLoginError("Incorrect email or password. Please try again.");
    } else {
      setPassword("");
    }

    setLoggingIn(false);
  }

  async function handleSignOut() {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
  }

  async function handleStatusChange(id: number, nextStatus: EnquiryStatus) {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setSavingId(id);
    setActionError(null);

    const { error } = await supabase
      .from("enquiries")
      .update({ status: nextStatus })
      .eq("id", id);

    if (error) {
      setActionError("Could not update status. Please try again.");
    } else {
      setEnquiries((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, status: nextStatus } : row
        )
      );
    }

    setSavingId(null);
  }

  async function handleSaveNote(id: number) {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const draft = (noteDrafts[id] ?? "").trim();
    setSavingId(id);
    setActionError(null);
    setSavedNoteId(null);

    const { error } = await supabase
      .from("enquiries")
      .update({ admin_notes: draft })
      .eq("id", id);

    if (error) {
      setActionError("Could not save note. Please try again.");
    } else {
      setEnquiries((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, admin_notes: draft } : row
        )
      );
      setNoteDrafts((prev) => ({ ...prev, [id]: draft }));
      setSavedNoteId(id);
      setTimeout(() => {
        setSavedNoteId((current) => (current === id ? null : current));
      }, 2000);
    }

    setSavingId(null);
  }

  async function handleDelete(id: number) {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setSavingId(id);
    setActionError(null);

    const { error } = await supabase.from("enquiries").delete().eq("id", id);

    if (error) {
      setActionError("Could not delete enquiry. Please try again.");
    } else {
      setEnquiries((prev) => prev.filter((row) => row.id !== id));
      setConfirmDeleteId(null);
    }

    setSavingId(null);
  }

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((row) => {
      if (branchFilter !== "all" && row.branch_id !== branchFilter) {
        return false;
      }
      if (statusFilter !== "all" && row.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        row.customer_name.toLowerCase().includes(q) ||
        (row.phone ?? "").toLowerCase().includes(q) ||
        (row.note ?? "").toLowerCase().includes(q) ||
        row.admin_notes.toLowerCase().includes(q) ||
        row.service_name.toLowerCase().includes(q)
      );
    });
  }, [enquiries, branchFilter, statusFilter, searchQuery]);

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((r) => r.status === "new").length,
      active: enquiries.filter(
        (r) => r.status === "in_store" || r.status === "in_care"
      ).length,
      ready: enquiries.filter((r) => r.status === "ready").length,
    };
  }, [enquiries]);

  if (!isSupabaseConfigured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-6 py-16 text-[#243D30]">
        <div className="w-full max-w-lg rounded-3xl border border-[#DCE1D6] bg-white p-8 shadow-xl shadow-[#243D30]/5 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#789477]">
            Fresh Fold Admin
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">
            Database keys not added yet.
          </h1>
          <p className="mt-3 text-sm leading-7 text-[#5D675F]">
            Add{" "}
            <code className="rounded bg-[#F0F2EC] px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="rounded bg-[#F0F2EC] px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            to{" "}
            <code className="rounded bg-[#F0F2EC] px-1.5 py-0.5 text-xs">
              .env.local
            </code>
            , then restart{" "}
            <code className="rounded bg-[#F0F2EC] px-1.5 py-0.5 text-xs">
              npm.cmd run dev
            </code>
            .
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#294B38] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition hover:bg-[#1E392A]"
          >
            ← Back to website
          </Link>
        </div>
      </main>
    );
  }

  if (!authReady || checkingRole) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-6 text-sm text-[#5D675F]">
        Loading Fresh Fold Admin...
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-6 py-16 text-[#243D30]">
        <div className="w-full max-w-md rounded-3xl border border-[#DCE1D6] bg-white p-8 shadow-xl shadow-[#243D30]/[0.06] sm:p-10">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-[#243D30]"
          >
            FRESH FOLD<span className="text-[#789477]">.</span>
          </Link>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#789477]">
            Protected Area
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Admin{" "}
            <span className="font-serif font-normal italic text-[#789477]">
              Sign in.
            </span>
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#5D675F]">
            Sign in with your Fresh Fold admin account to manage branch
            enquiries.
          </p>

          <form className="mt-7 space-y-4" onSubmit={handleLogin}>
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#243D30]"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                className="mt-2 w-full rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-3 text-sm text-[#243D30] placeholder:text-[#8E968D] transition focus:border-[#294B38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#294B38]/15"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#243D30]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="mt-2 w-full rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-3 text-sm text-[#243D30] placeholder:text-[#8E968D] transition focus:border-[#294B38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#294B38]/15"
              />
            </div>

            {loginError && (
              <p className="rounded-xl border border-[#E5C6C3] bg-[#FDF3F2] px-4 py-2.5 text-xs text-[#8A2F2A]">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="mt-2 w-full cursor-pointer rounded-full bg-[#294B38] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] transition hover:bg-[#1E392A] disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-6 border-t border-[#E6EAE0] pt-5 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-[#5D675F] transition hover:text-[#243D30]"
            >
              ← Return to Fresh Fold website
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-6 py-16 text-[#243D30]">
        <div className="w-full max-w-md rounded-3xl border border-[#DCE1D6] bg-white p-8 shadow-xl shadow-[#243D30]/5">
          <h1 className="text-2xl font-semibold tracking-tight">
            Access not granted
          </h1>
          <p className="mt-3 text-sm leading-7 text-[#5D675F]">
            You are signed in as{" "}
            <span className="font-semibold text-[#243D30]">
              {session.user.email}
            </span>
            , but this account is not listed in{" "}
            <code className="rounded bg-[#F0F2EC] px-1.5 py-0.5 text-xs">
              public.admin_users
            </code>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="cursor-pointer rounded-full bg-[#294B38] px-6 py-2.5 text-sm font-semibold text-[#FAF9F6] hover:bg-[#1E392A]"
            >
              Sign out
            </button>
            <Link
              href="/"
              className="rounded-full border border-[#DCE1D6] px-6 py-2.5 text-sm font-semibold text-[#243D30] hover:bg-[#F2F4EE]"
            >
              Website
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#243D30]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E6DB] bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-10">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-[#243D30]"
            >
              FRESH FOLD<span className="text-[#789477]">.</span>
            </Link>
            <span className="rounded-full border border-[#D4DEC9] bg-[#EEF3EA] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#294B38]">
              Admin
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <span className="hidden text-[#5D675F] sm:inline">
              {session.user.email}
            </span>
            <Link
              href="/"
              className="rounded-full border border-[#DCE1D6] px-4 py-2 font-medium text-[#243D30] transition hover:bg-[#EEF1EA]"
            >
              View site ↗
            </Link>
            <button
              type="button"
              onClick={() => void loadAdminData(session)}
              className="cursor-pointer rounded-full border border-[#DCE1D6] px-4 py-2 font-medium text-[#243D30] transition hover:bg-[#EEF1EA]"
            >
              Refresh
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="cursor-pointer rounded-full bg-[#294B38] px-4 py-2 font-semibold text-[#FAF9F6] transition hover:bg-[#1E392A]"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        {/* Heading */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#789477]">
            Branch Operations · Jaipur &amp; Alwar
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Service{" "}
            <span className="font-serif font-normal italic text-[#789477]">
              enquiries.
            </span>
          </h1>
        </div>

        {/* Summary Counters */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Total Enquiries", value: counts.total },
            { label: "New", value: counts.newCount },
            { label: "Received / In Care", value: counts.active },
            { label: "Ready in Store", value: counts.ready },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#DCE1D6] bg-white px-5 py-4"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#789477]">
                {stat.label}
              </p>
              <p className="mt-2 font-serif text-3xl text-[#243D30]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="mt-8 grid gap-3 rounded-2xl border border-[#DCE1D6] bg-white p-4 sm:grid-cols-3">
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search name, phone, service, or note..."
            className="rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#243D30] placeholder:text-[#8E968D] focus:border-[#294B38] focus:bg-white focus:outline-none"
          />

          <select
            aria-label="Filter by branch"
            value={branchFilter}
            onChange={(event) => setBranchFilter(event.target.value)}
            className="rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#243D30] focus:border-[#294B38] focus:bg-white focus:outline-none"
          >
            <option value="all">All branches (3)</option>
            {Object.entries(BRANCH_LABELS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as "all" | EnquiryStatus)
            }
            className="rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#243D30] focus:border-[#294B38] focus:bg-white focus:outline-none"
          >
            <option value="all">All statuses</option>
            {STATUS_ORDER.map((status) => (
              <option key={status} value={status}>
                {STATUS_META[status].label}
              </option>
            ))}
          </select>
        </div>

        {actionError && (
          <div className="mt-5 rounded-xl border border-[#E5C6C3] bg-[#FDF3F2] px-4 py-3 text-sm text-[#8A2F2A]">
            {actionError}
          </div>
        )}

        {/* Enquiries List */}
        <div className="mt-6 space-y-4">
          {loadingData ? (
            <div className="rounded-2xl border border-[#DCE1D6] bg-white px-6 py-14 text-center text-sm text-[#5D675F]">
              Loading enquiries...
            </div>
          ) : filteredEnquiries.length === 0 ? (
            <div className="rounded-2xl border border-[#DCE1D6] bg-white px-6 py-14 text-center">
              <p className="text-base font-semibold text-[#243D30]">
                {enquiries.length === 0
                  ? "No enquiries yet"
                  : "No matching enquiries"}
              </p>
              <p className="mt-1.5 text-sm text-[#5D675F]">
                {enquiries.length === 0
                  ? "Submit a test enquiry on the homepage and click Refresh."
                  : "Try clearing one of the filters above."}
              </p>
            </div>
          ) : (
            filteredEnquiries.map((row) => {
              const meta = STATUS_META[row.status];
              const isBusy = savingId === row.id;
              return (
                <article
                  key={row.id}
                  className="rounded-2xl border border-[#DCE1D6] bg-white p-5 shadow-sm shadow-[#243D30]/[0.03] sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    {/* Customer & Service Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-lg font-semibold text-[#243D30]">
                          {row.customer_name}
                        </h2>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        <span className="text-xs text-[#7A8379]">
                          #{row.id} · {formatDate(row.created_at)}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#5D675F]">
                        <span>
                          <strong className="font-medium text-[#243D30]">
                            Branch:
                          </strong>{" "}
                          {BRANCH_LABELS[row.branch_id] ?? row.branch_id}
                        </span>
                        <span>
                          <strong className="font-medium text-[#243D30]">
                            Service:
                          </strong>{" "}
                          {row.service_name}
                        </span>
                        {row.phone && (
                          <span>
                            <strong className="font-medium text-[#243D30]">
                              Phone:
                            </strong>{" "}
                            <a
                              href={`tel:${row.phone}`}
                              className="underline decoration-[#C9D2C1] underline-offset-2 hover:text-[#294B38]"
                            >
                              {row.phone}
                            </a>
                          </span>
                        )}
                      </div>

                      {row.note && (
                        <p className="mt-3 rounded-xl bg-[#F6F7F2] px-4 py-2.5 text-sm leading-6 text-[#3E4940]">
                          {row.note}
                        </p>
                      )}
                    </div>

                    {/* Status & Quick Actions */}
                    <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                      <select
                        aria-label={`Status for ${row.customer_name}`}
                        disabled={isBusy}
                        value={row.status}
                        onChange={(event) =>
                          void handleStatusChange(
                            row.id,
                            event.target.value as EnquiryStatus
                          )
                        }
                        className="rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#243D30] focus:border-[#294B38] focus:bg-white focus:outline-none disabled:opacity-60"
                      >
                        {STATUS_ORDER.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_META[status].label}
                          </option>
                        ))}
                      </select>

                      {row.phone && (
                        <a
                          href={getWhatsAppReplyUrl(
                            row.phone,
                            row.customer_name,
                            row.status
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl border border-[#C9D2C1] bg-[#EEF3EA] px-3 py-2 text-xs font-semibold text-[#294B38] transition hover:bg-[#294B38] hover:text-[#FAF9F6]"
                        >
                          WhatsApp ↗
                        </a>
                      )}

                      {confirmDeleteId === row.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleDelete(row.id)}
                            className="cursor-pointer rounded-xl bg-[#9B2C2C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#7D2222]"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="cursor-pointer rounded-xl border border-[#DCE1D6] px-3 py-2 text-xs text-[#5D675F] hover:bg-[#F3F4F1]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(row.id)}
                          className="cursor-pointer rounded-xl border border-[#E6DCD9] px-3 py-2 text-xs font-medium text-[#8A4640] transition hover:bg-[#FDF3F2]"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Internal Staff Note */}
                  <div className="mt-4 flex flex-col gap-2 border-t border-[#E8ECE3] pt-4 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      maxLength={1000}
                      value={noteDrafts[row.id] ?? ""}
                      onChange={(event) =>
                        setNoteDrafts((prev) => ({
                          ...prev,
                          [row.id]: event.target.value,
                        }))
                      }
                      placeholder="Internal note (item count, quote, tag number...)"
                      className="flex-1 rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-3.5 py-2 text-xs text-[#243D30] placeholder:text-[#8E968D] focus:border-[#294B38] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleSaveNote(row.id)}
                      className="cursor-pointer rounded-xl border border-[#294B38] px-4 py-2 text-xs font-semibold text-[#294B38] transition hover:bg-[#294B38] hover:text-[#FAF9F6] disabled:opacity-60"
                    >
                      {savedNoteId === row.id ? "Saved ✓" : "Save note"}
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
}