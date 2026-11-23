"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, CircleCheck, KeyRound, Link2Off, MailCheck } from "lucide-react";
import { signIn } from "@/lib/session";
import { NOT_CONNECTED, PASSWORD_MIN, STRENGTH_LABEL, isEmail, maskEmail, passwordStrength } from "@/lib/auth";
import { Field, Notice, OtpInput, PasswordInput, PrimaryButton, PrimaryLink, StatusIcon, inputCls } from "./AuthUI";

const RESEND_SECONDS = 30;
const CODE_LENGTH = 6;

export function useCountdown(start: number) {
  const [left, setLeft] = useState(start);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return [left, () => setLeft(start)] as const;
}

function Title({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <>
      <StatusIcon>{icon}</StatusIcon>
      <h1 className="mt-[24px] text-[32px] font-bold leading-[40px] tracking-[-0.01em] text-ink">{title}</h1>
      <div className="mt-[8px] text-[16px] leading-[24px] text-muted">{children}</div>
    </>
  );
}

function BackToSignIn() {
  return (
    <Link href="/login" className="mt-[28px] inline-flex items-center gap-[6px] text-[14px] font-medium text-muted hover:text-gold">
      <ArrowLeft size={15} /> Back to sign in
    </Link>
  );
}

export function ResendRow({ label, onResend }: { label: string; onResend: () => void }) {
  const [left, restart] = useCountdown(RESEND_SECONDS);
  return (
    <p className="mt-[20px] text-center text-[14px] text-muted" aria-live="polite">
      {label}{" "}
      {left > 0 ? (
        <span>Resend in 0:{String(left).padStart(2, "0")}</span>
      ) : (
        <button
          type="button"
          onClick={() => {
            restart();
            onResend();
          }}
          className="font-medium text-gold-dark hover:underline"
        >
          Resend
        </button>
      )}
    </p>
  );
}

/* ---------- Sign up → verify email ---------- */

export function VerifyEmail() {
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);
  const [resent, setResent] = useState(false);

  if (!isEmail(email)) {
    return (
      <Title icon={<Link2Off size={28} strokeWidth={1.6} />} title="Verify your email">
        <p>Start by creating an account, and we&apos;ll send a verification code to your email.</p>
        <PrimaryLink href="/signup" className="mt-[24px]">Create Account</PrimaryLink>
      </Title>
    );
  }

  if (verified) {
    return (
      <>
        <Title icon={<CircleCheck size={30} strokeWidth={1.6} />} title="Email verified">
          <p>
            <span className="font-medium text-ink">{email}</span> is confirmed and you&apos;re signed in. You can now manage bookings, save trips and check out faster.
          </p>
        </Title>
        <div className="mt-[28px] grid gap-[12px] sm:grid-cols-2">
          <PrimaryLink href="/#book">Book a Ride</PrimaryLink>
          <Link
            href="/"
            className="flex h-[48px] items-center justify-center rounded-[6px] border border-line text-[16px] font-medium text-ink transition hover:border-gold"
          >
            Go to Home
          </Link>
        </div>
      </>
    );
  }

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length < CODE_LENGTH) {
      setError(`Enter the ${CODE_LENGTH}-digit code from your email`);
      return;
    }
    // Stand-in until auth is connected: any 6 digits verifies and signs the new user in.
    signIn({ email, name: params.get("name") ?? undefined }, true);
    setVerified(true);
  };

  return (
    <>
      <Title icon={<MailCheck size={28} strokeWidth={1.6} />} title="Check your email">
        <p>
          We sent a {CODE_LENGTH}-digit verification code to <span className="font-medium text-ink">{maskEmail(email)}</span>. Enter it below to activate your
          account.
        </p>
      </Title>
      <form onSubmit={verify} noValidate className="mt-[32px]">
        <OtpInput
          length={CODE_LENGTH}
          value={code}
          onChange={(v) => {
            setCode(v);
            setError(null);
          }}
          invalid={!!error}
        />
        {error && <p className="mt-[8px] text-[13px] text-[#C2410C]">{error}</p>}
        <PrimaryButton type="submit" className="mt-[24px]">
          Verify Email
        </PrimaryButton>
      </form>
      <ResendRow label="Didn't get the email?" onResend={() => setResent(true)} />
      {resent && <p className="mt-[4px] text-center text-[13px] text-muted">A new code is on its way. Check your spam folder too.</p>}
      <p className="mt-[24px] text-center text-[14px] text-muted">
        Wrong address?{" "}
        <Link href="/signup" className="font-medium text-gold-dark hover:underline">
          Change email
        </Link>
      </p>
    </>
  );
}

/* ---------- Forgot password → reset link sent ---------- */

export function ForgotPassword() {
  const params = useSearchParams();
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <>
        <Title icon={<MailCheck size={28} strokeWidth={1.6} />} title="Check your inbox">
          <p>
            If an account exists for <span className="font-medium text-ink">{email.trim()}</span>, we&apos;ve sent a link to reset your password. The link expires in
            30 minutes.
          </p>
        </Title>
        <ResendRow label="Didn't get the email?" onResend={() => undefined} />
        <Notice>
          {NOT_CONNECTED}{" "}
          <Link href="/reset-password?token=preview" className="font-medium text-gold-dark underline underline-offset-2">
            Preview the reset page
          </Link>
        </Notice>
        <p className="mt-[20px] text-center text-[14px] text-muted">
          Used a different email?{" "}
          <button type="button" onClick={() => setSent(false)} className="font-medium text-gold-dark hover:underline">
            Try again
          </button>
        </p>
        <BackToSignIn />
      </>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError("Enter a valid email address");
      document.getElementById("fp-email")?.focus();
      return;
    }
    setError(null);
    // Always show the same message whether or not the account exists, so addresses can't be probed.
    setSent(true);
  };

  return (
    <>
      <Title icon={<KeyRound size={28} strokeWidth={1.6} />} title="Forgot password?">
        <p>Enter the email you use for Premium Transfers and we&apos;ll send you a link to reset your password.</p>
      </Title>
      <form onSubmit={submit} noValidate className="mt-[32px] space-y-[24px]">
        <Field id="fp-email" label="Email Address" required error={error ?? undefined}>
          <input
            id="fp-email"
            type="email"
            autoComplete="email"
            placeholder="john@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={error ? "fp-email-error" : undefined}
            className={inputCls}
          />
        </Field>
        <PrimaryButton type="submit">Send Reset Link</PrimaryButton>
      </form>
      <BackToSignIn />
    </>
  );
}

/* ---------- Reset link → new password ---------- */

export function ResetPassword() {
  const params = useSearchParams();
  const token = params.get("token");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [done, setDone] = useState(false);

  if (!token) {
    return (
      <>
        <Title icon={<Link2Off size={28} strokeWidth={1.6} />} title="Link expired">
          <p>This password reset link is invalid or has expired. Request a new one and use it within 30 minutes.</p>
        </Title>
        <PrimaryLink href="/forgot-password" className="mt-[28px]">Request a New Link</PrimaryLink>
        <BackToSignIn />
      </>
    );
  }

  if (done) {
    return (
      <>
        <Title icon={<CircleCheck size={30} strokeWidth={1.6} />} title="Password updated">
          <p>Your password has been changed. For your security, you&apos;ve been signed out on other devices.</p>
        </Title>
        <Notice>{NOT_CONNECTED}</Notice>
        <PrimaryLink href="/login" className="mt-[28px]">Sign In</PrimaryLink>
      </>
    );
  }

  const strength = passwordStrength(password);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (password.length < PASSWORD_MIN) next.password = `Use at least ${PASSWORD_MIN} characters`;
    if (confirm !== password) next.confirm = "Passwords don't match";
    setErrors(next);
    if (next.password) return document.getElementById("rp-password")?.focus();
    if (next.confirm) return document.getElementById("rp-confirm")?.focus();
    setDone(true);
  };

  return (
    <>
      <Title icon={<KeyRound size={28} strokeWidth={1.6} />} title="Set a new password">
        <p>Choose a strong password you don&apos;t use anywhere else.</p>
      </Title>
      <form onSubmit={submit} noValidate className="mt-[32px] space-y-[24px]">
        <Field id="rp-password" label="New Password" required error={errors.password}>
          <PasswordInput id="rp-password" value={password} onChange={setPassword} placeholder={`Min. ${PASSWORD_MIN} characters`} autoComplete="new-password" invalid={!!errors.password} />
          {password && <p className="mt-[8px] text-[12px] text-muted">Strength: {STRENGTH_LABEL[strength]}</p>}
        </Field>
        <Field id="rp-confirm" label="Confirm New Password" required error={errors.confirm}>
          <PasswordInput id="rp-confirm" value={confirm} onChange={setConfirm} placeholder="••••••••" autoComplete="new-password" invalid={!!errors.confirm} />
        </Field>
        <PrimaryButton type="submit">Update Password</PrimaryButton>
      </form>
      <BackToSignIn />
    </>
  );
}
