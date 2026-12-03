"use client";

import { useSyncExternalStore } from "react";

/**
 * Stand-in signed-in session until a real auth provider is connected.
 * Kept in the `pt-session` cookie so src/middleware.ts can send signed-out visitors to /login
 * before any page renders. "Remember me" keeps the cookie for 30 days; otherwise it ends
 * when the browser closes.
 * Not secure: anyone can set the cookie from the browser console. Replace with the provider's
 * signed, httpOnly session cookie before launch.
 */

export type Session = { email: string; name?: string; signedInAt: string };

export const SESSION_COOKIE = "pt-session";
const EVENT = "pt-session-change";
const PING = "pt-session-ping"; // localStorage key touched on change so other tabs re-read
const REMEMBER_SECONDS = 60 * 60 * 24 * 30;

function read(): string | null {
  const hit = document.cookie.split("; ").find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!hit) return null;
  try {
    return decodeURIComponent(hit.slice(SESSION_COOKIE.length + 1));
  } catch {
    return null;
  }
}

function write(value: string | null, maxAge?: number) {
  const base = `${SESSION_COOKIE}=${value ? encodeURIComponent(value) : ""}; Path=/; SameSite=Lax`;
  document.cookie = value === null ? `${base}; Max-Age=0` : maxAge ? `${base}; Max-Age=${maxAge}` : base;
  try {
    localStorage.setItem(PING, String(Date.now()));
  } catch {
    /* other tabs just won't update until they reload */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function signIn(s: { email: string; name?: string }, remember = false) {
  const value = JSON.stringify({ ...s, email: s.email.trim(), signedInAt: new Date().toISOString() } satisfies Session);
  write(value, remember ? REMEMBER_SECONDS : undefined);
}

/** Clears the session and goes to the sign-in page (every other page needs a session). */
export function signOut() {
  write(null);
  window.location.assign("/login");
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb); // other tabs
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Current session, or null. Always null during server render, so the first paint shows "Log in". */
export function useSession(): Session | null {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

/** "John Doe" → "JD"; falls back to the email's first letter. */
export function initials(s: Session) {
  const fromName = (s.name ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  return fromName || s.email.slice(0, 1).toUpperCase();
}

export const displayName = (s: Session) => s.name?.split(/\s+/)[0] || s.email.split("@")[0];
