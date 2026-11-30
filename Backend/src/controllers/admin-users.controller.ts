import type { Request, Response } from "express";
import { getSessionFromRequest } from "../middleware/req-session";
import { isSuperAdmin, toSafeUser } from "../utils/user-dto";
import {
  createUserWithRole,
  findUserByEmail,
  findUserById,
  listUsersOrdered,
  updateUserRole,
} from "../services/user.service";
import { hashPassword } from "../utils/password";
import { isReservedStaffEmail } from "../config/env";
import { ROLES, type Role } from "../utils/types";

export async function listUsers(req: Request, res: Response) {
  const session = await getSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized." });
  }

  const user = await findUserById(session.userId);
  if (!user?.isActive || !isSuperAdmin(user.role)) {
    return res.status(403).json({ error: "Forbidden." });
  }

  const users = await listUsersOrdered();
  return res.json({ users: users.map(toSafeUser) });
}

export async function updateRole(req: Request, res: Response) {
  const session = await getSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized." });
  }

  const admin = await findUserById(session.userId);
  if (!admin?.isActive || !isSuperAdmin(admin.role)) {
    return res.status(403).json({ error: "Forbidden." });
  }

  try {
    const role = req.body?.role as Role | undefined;
    if (!role || !ROLES.includes(role)) {
      return res.status(400).json({ error: "Invalid role." });
    }

    const updated = await updateUserRole(req.params.id, role);
    return res.json({ user: toSafeUser(updated) });
  } catch (e) {
    if (e instanceof Error && e.message === "NOT_FOUND") {
      return res.status(404).json({ error: "Not found." });
    }
    return res.status(400).json({ error: "Invalid request." });
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 6;

/** Superadmin: create an account (any role) that can log in straight away. */
export async function createUser(req: Request, res: Response) {
  const session = await getSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized." });
  }

  const admin = await findUserById(session.userId);
  if (!admin?.isActive || !isSuperAdmin(admin.role)) {
    return res.status(403).json({ error: "Forbidden." });
  }

  try {
    const fullName = String(req.body?.fullName ?? "").trim().slice(0, 200);
    const email = String(req.body?.email ?? "").trim().toLowerCase().slice(0, 320);
    const password = String(req.body?.password ?? "");
    const role = (req.body?.role ?? "USER") as Role;

    if (!fullName) return res.status(400).json({ error: "Full name is required." });
    if (!email || !EMAIL_RE.test(email)) return res.status(400).json({ error: "A valid email is required." });
    if (password.length < MIN_PASSWORD) {
      return res.status(400).json({ error: `Password must be at least ${MIN_PASSWORD} characters.` });
    }
    if (!ROLES.includes(role)) return res.status(400).json({ error: "Invalid role." });

    if (isReservedStaffEmail(email)) {
      return res.status(409).json({ error: "This email is reserved for a built-in staff account." });
    }
    if (await findUserByEmail(email)) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }

    const user = await createUserWithRole({
      fullName,
      email,
      passwordHash: await hashPassword(password),
      role,
    });
    return res.status(201).json({ user: toSafeUser(user) });
  } catch (e) {
    if (e && typeof e === "object" && "code" in e && (e as { code: unknown }).code === 11000) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    console.error("[admin-users] create", e);
    return res.status(500).json({ error: "Could not create user." });
  }
}
