import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { cookies } from "next/headers"

// ─────────────────────────────────────────────
// The secret key used to sign and verify tokens
// It lives in your .env file — never hardcode it
// ─────────────────────────────────────────────

const JWT_SECRET = process.env.JWT_SECRET!
const COOKIE_NAME = "swiftship_admin_token"
const COOKIE_MAX_AGE = 60 * 60 * 8 // 8 hours in seconds

// ─────────────────────────────────────────────
// The shape of data we store inside the token
// ─────────────────────────────────────────────

type AdminPayload = {
  id: string
  email: string
  name: string
}

// ─────────────────────────────────────────────
// HASH PASSWORD
// Used when creating the admin account
// Turns "Swift@Admin2026" into a scrambled string
// that can never be reversed
// ─────────────────────────────────────────────

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

// ─────────────────────────────────────────────
// VERIFY PASSWORD
// Compares what user typed with the hashed version
// Returns true or false
// ─────────────────────────────────────────────

export async function verifyPassword(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword)
}

// ─────────────────────────────────────────────
// CREATE TOKEN
// After admin logs in successfully, we generate
// a JWT token that proves they are logged in
// ─────────────────────────────────────────────

export function createToken(payload: AdminPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: "8h", // token expires after 8 hours
  })
}

// ─────────────────────────────────────────────
// VERIFY TOKEN
// Checks if a token is valid and not expired
// Returns the admin data inside it, or null
// ─────────────────────────────────────────────

export function verifyToken(token: string): AdminPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminPayload
    return decoded
  } catch {
    // Token is invalid or expired
    return null
  }
}

// ─────────────────────────────────────────────
// SET AUTH COOKIE
// After login, store the token in a cookie
// The browser sends this cookie on every request
// ─────────────────────────────────────────────

export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true, // JavaScript can't read it — prevents attacks
    secure: process.env.NODE_ENV === "production", // HTTPS only in production
    sameSite: "lax", // protects against cross-site attacks
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  })
}

// ─────────────────────────────────────────────
// GET AUTH COOKIE
// Read the token from the cookie on each request
// ─────────────────────────────────────────────

export async function getAuthCookie(): Promise<string | null> {
  const cookieStore = await cookies()
  const cookie = cookieStore.get(COOKIE_NAME)
  return cookie?.value ?? null
}

// ─────────────────────────────────────────────
// CLEAR AUTH COOKIE
// Called when admin logs out
// ─────────────────────────────────────────────

export async function clearAuthCookie(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}

// ─────────────────────────────────────────────
// GET CURRENT ADMIN
// The main function used across the app
// Call this anywhere to check if admin is logged in
// Returns admin data or null
// ─────────────────────────────────────────────

export async function getCurrentAdmin(): Promise<AdminPayload | null> {
  const token = await getAuthCookie()
  if (!token) return null
  return verifyToken(token)
}
