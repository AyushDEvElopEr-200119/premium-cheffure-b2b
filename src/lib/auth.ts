/**
 * Authentication adapter for the sign-in / sign-up / email flows.
 *
 * No account system is connected yet, so nothing here creates accounts, checks passwords or
 * sends email. The screens use these helpers so the whole flow can be reviewed; swap the
 * bodies for a real provider (e.g. Auth.js, Supabase Auth, Clerk) without touching the pages.
 */
export const AUTH_CONNECTED = false;

export const PASSWORD_MIN = 8;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/** 0–4: length, upper+lower, number, symbol. */
export function passwordStrength(pw: string) {
  let s = 0;
  if (pw.length >= PASSWORD_MIN) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

export const STRENGTH_LABEL = ["Too short", "Weak", "Fair", "Good", "Strong"];

/** Hides most of an address for "we sent a code to j•••@company.com". */
export function maskEmail(email: string) {
  const [user, domain] = email.split("@");
  if (!domain) return email;
  return `${user.slice(0, 1)}${"•".repeat(Math.max(user.length - 1, 2))}@${domain}`;
}

export const NOT_CONNECTED = "Accounts aren't connected yet, so this is a preview of the flow: no account was created and no email was sent.";
