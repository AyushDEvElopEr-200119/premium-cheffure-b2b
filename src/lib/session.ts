"use client";

import { useSyncExternalStore } from "react";

/**
 * Stand-in signed-in session, kept in the browser until a real auth provider is connected.
 * "Remember me" keeps it in localStorage (survives closing the browser); otherwise sessionStorage.
 * Not secure: anyone can set it from the browser console. Replace with the provider's
 * server-side session (httpOnly cookie) before launch.
 */

export type Session = { email: string; name?: string; signedInAt: string };

const KEY = "pt-session";
const EVENT = "pt-session-change";

function read(): string | null {
  try {
    return localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function signIn(s: { email: string; name?: string }, remember = false) {
  const value = JSON.stringify({ ...s, email: s.email.trim(), signedInAt: new Date().toISOString() } satisfies Session);
  try {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    (remember ? localStorage : sessionStorage).setItem(KEY, value);
  } catch {
    /* storage blocked: the session only lasts for this page view */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function signOut() {
  try {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
  window.dispatchEvent(new Event(EVENT));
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
