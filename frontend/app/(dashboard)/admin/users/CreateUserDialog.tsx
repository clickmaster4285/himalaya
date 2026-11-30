"use client";

import { useState } from "react";
import { Check, Copy, Eye, EyeOff, Loader2, UserPlus, Wand2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { SafeUser } from "@/lib/user-public";

const ROLES = ["USER", "BOOKING_MANAGER", "SUPERADMIN"] as const;
type Role = (typeof ROLES)[number];

const ROLE_OPTIONS: Record<Role, { label: string; hint: string }> = {
  USER: { label: "Guest", hint: "Can make and view their own bookings." },
  BOOKING_MANAGER: { label: "Booking manager", hint: "Manages bookings, packages, expenses and inquiries." },
  SUPERADMIN: { label: "Admin", hint: "Full access, including users, villas and deleting records." },
};

const MIN_PASSWORD = 6;

/** 12-char password without look-alike characters (0/O, 1/l/I). */
function generatePassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%";
  const bytes = new Uint32Array(12);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

type Created = { user: SafeUser; password: string };

export default function CreateUserDialog({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (user: SafeUser) => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("USER");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<Created | null>(null);
  const [copied, setCopied] = useState(false);

  function reset() {
    setFullName("");
    setEmail("");
    setPassword("");
    setRole("USER");
    setShowPassword(false);
    setError(null);
    setCreated(null);
    setCopied(false);
  }

  function handleOpenChange(next: boolean) {
    if (!next) reset();
    onOpenChange(next);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < MIN_PASSWORD) {
      setError(`Password must be at least ${MIN_PASSWORD} characters.`);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ fullName, email, password, role }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not create user.");
        return;
      }
      setCreated({ user: data.user, password });
      onCreated(data.user);
    } catch {
      setError("Could not reach the server.");
    } finally {
      setSubmitting(false);
    }
  }

  const loginUrl = typeof window !== "undefined" ? `${window.location.origin}/login` : "/login";

  async function copyDetails() {
    if (!created) return;
    const text = [
      `Your Himalaya Villas account is ready.`,
      `Login: ${loginUrl}`,
      `Email: ${created.user.email}`,
      `Password: ${created.password}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md border-[#e0d5c8] bg-white sm:rounded-2xl">
        {created ? (
          <>
            <DialogHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                <Check className="h-5 w-5" strokeWidth={2.25} aria-hidden />
              </div>
              <DialogTitle className="font-display text-xl text-[#1a1816]">Account created</DialogTitle>
              <DialogDescription className="font-sans text-[13px] text-[#6b655c]">
                {created.user.fullName} can log in now with these details. Share them securely. The password
                isn&apos;t shown again.
              </DialogDescription>
            </DialogHeader>

            <dl className="space-y-2 rounded-xl border border-[#ebe4dc] bg-[#faf8f5] p-4 font-sans text-[13px]">
              <Row label="Login page" value={loginUrl} />
              <Row label="Email" value={created.user.email} />
              <Row label="Password" value={created.password} mono />
              <Row label="Access" value={ROLE_OPTIONS[created.user.role as Role]?.label ?? created.user.role} />
            </dl>

            <DialogFooter className="gap-2 sm:gap-2">
              <Button type="button" variant="outline" className="border-[#e0d5c8]" onClick={() => setCreated(null)}>
                Create another
              </Button>
              <Button type="button" className="bg-[#1c1916] hover:bg-[#2a241c]" onClick={copyDetails}>
                {copied ? <Check className="mr-2 h-4 w-4" aria-hidden /> : <Copy className="mr-2 h-4 w-4" aria-hidden />}
                {copied ? "Copied" : "Copy login details"}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <DialogHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1c1916] text-[#e8dfd0]">
                <UserPlus className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <DialogTitle className="font-display text-xl text-[#1a1816]">Create user</DialogTitle>
              <DialogDescription className="font-sans text-[13px] text-[#6b655c]">
                The account is active straight away. No sign-up or email verification needed.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-2">
              <Label htmlFor="cu-name" className="font-sans text-[12px] font-semibold text-[#5c564c]">
                Full name
              </Label>
              <Input
                id="cu-name"
                required
                autoComplete="off"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="border-[#e0d5c8] bg-[#faf8f5]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cu-email" className="font-sans text-[12px] font-semibold text-[#5c564c]">
                Email
              </Label>
              <Input
                id="cu-email"
                type="email"
                required
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-[#e0d5c8] bg-[#faf8f5]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="cu-password" className="font-sans text-[12px] font-semibold text-[#5c564c]">
                  Password
                </Label>
                <button
                  type="button"
                  onClick={() => {
                    setPassword(generatePassword());
                    setShowPassword(true);
                  }}
                  className="inline-flex items-center gap-1 font-sans text-[12px] font-semibold text-[#9a7b3a] hover:text-[#7a6129]"
                >
                  <Wand2 className="h-3.5 w-3.5" aria-hidden />
                  Generate
                </button>
              </div>
              <div className="relative">
                <Input
                  id="cu-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={MIN_PASSWORD}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-[#e0d5c8] bg-[#faf8f5] pr-10 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#9a9288] hover:text-[#1a1816]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="font-sans text-[11px] text-[#9a9288]">At least {MIN_PASSWORD} characters.</p>
            </div>

            <div className="space-y-2">
              <Label className="font-sans text-[12px] font-semibold text-[#5c564c]">Access level</Label>
              <Select value={role} onValueChange={(v) => setRole(v as Role)}>
                <SelectTrigger className="border-[#e0d5c8] bg-[#faf8f5]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-[#e5dcc8]">
                  {ROLES.map((r) => (
                    <SelectItem key={r} value={r}>
                      {ROLE_OPTIONS[r].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="font-sans text-[11px] text-[#7a7168]">{ROLE_OPTIONS[role].hint}</p>
            </div>

            {error && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 font-sans text-[13px] text-rose-800">
                {error}
              </p>
            )}

            <DialogFooter className="gap-2 sm:gap-2">
              <Button type="button" variant="outline" className="border-[#e0d5c8]" onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={submitting} className="bg-[#1c1916] hover:bg-[#2a241c]">
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
                Create user
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 text-[#7a7168]">{label}</dt>
      <dd className={`break-all text-right font-semibold text-[#1a1816] ${mono ? "font-mono" : ""}`}>{value}</dd>
    </div>
  );
}
