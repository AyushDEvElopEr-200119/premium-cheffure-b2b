"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, MailCheck } from "lucide-react";
import { isEmail, maskEmail } from "@/lib/auth";
import { signIn } from "@/lib/session";
import { AuthHeading, CheckRow, Field, Notice, OtpInput, PrimaryButton, SocialSignIn, StatusIcon, inputCls } from "./AuthUI";
import { ResendRow } from "./EmailFlows";

/**
 * Passwordless sign-in: email → one-time code sent to that email → signed in.
 * Values from the 1600px "Welcome Back" design (password field replaced by the code step).
 */

const CODE_LENGTH = 6;
const SUCCESS_MS = 1900; // length of the sign-in animation before redirecting
type Step = "email" | "code" | "success";

/** Gold ring draws in, the check ticks, then "Welcome back" while a bar fills toward the redirect. */
function SignInSuccess({ email }: { email: string }) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status" aria-live="polite">
      <span className="pt-success-badge flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#F8F4EA]">
        <svg width="64" height="64" viewBox="0 0 76 76" fill="none" aria-hidden>
          <circle className="pt-success-ring" cx="38" cy="38" r="34" stroke="#C9A036" strokeWidth="3" strokeLinecap="round" transform="rotate(-90 38 38)" />
          <path className="pt-success-check" d="M24 39.5 34 49 53 29" stroke="#C9A036" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h1 className="pt-fade-up mt-[28px] text-[32px] font-bold leading-[40px] tracking-[-0.01em] text-ink" style={{ animationDelay: "0.9s" }}>
        Welcome back
      </h1>
      <p className="pt-fade-up mt-[8px] text-[16px] text-muted" style={{ animationDelay: "1.05s" }}>
        Signed in as <span className="font-medium text-ink">{email}</span>
      </p>
      <div className="pt-fade-up mt-[28px] w-[200px]" style={{ animationDelay: "1.1s" }}>
        <div className="h-[3px] overflow-hidden rounded-full bg-line">
          <div className="pt-progress h-full rounded-full bg-gold" style={{ ["--pt-progress-ms" as string]: `${SUCCESS_MS}ms` }} />
        </div>
        <p className="mt-[10px] text-[13px] text-muted">Taking you to your account…</p>
      </div>
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [remember, setRemember] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!isEmail(email)) {
      setEmailError("Enter a valid email address");
      document.getElementById("login-email")?.focus();
      return;
    }
    setEmailError(null);
    // A real provider emails a one-time code here.
    setCode("");
    setCodeError(null);
    setResent(false);
    setStep("code");
  };

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length < CODE_LENGTH) {
      setCodeError(`Enter the ${CODE_LENGTH}-digit code from your email`);
      return;
    }
    // Stand-in until auth is connected: any 6 digits signs in. A real provider checks the code here.
    signIn({ email }, remember);
    // Play the success animation, then continue. Only same-site paths are followed, so the
    // redirect can't be pointed at another website.
    setStep("success");
    const next = params.get("next");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/"), reduced ? 600 : SUCCESS_MS);
  };

  if (step === "success") return <SignInSuccess email={email.trim()} />;

  if (step === "code") {
    return (
      <>
        <button
          type="button"
          onClick={() => setStep("email")}
          className="inline-flex items-center gap-[6px] text-[14px] font-medium text-muted hover:text-gold"
        >
          <ArrowLeft size={15} /> Back
        </button>
        <div className="mt-[20px]">
          <StatusIcon>
            <MailCheck size={28} strokeWidth={1.6} />
          </StatusIcon>
        </div>
        <h1 className="mt-[24px] text-[32px] font-bold leading-[40px] tracking-[-0.01em] text-ink">Check your email</h1>
        <p className="mt-[8px] text-[16px] leading-[24px] text-muted">
          We sent a {CODE_LENGTH}-digit sign-in code to <span className="font-medium text-ink">{maskEmail(email.trim())}</span>. It expires in 10 minutes.
        </p>
        <form onSubmit={verify} noValidate className="mt-[32px]">
          <OtpInput
            length={CODE_LENGTH}
            value={code}
            onChange={(v) => {
              setCode(v);
              setCodeError(null);
            }}
            invalid={!!codeError}
            autoFocus
          />
          {codeError && <p className="mt-[8px] text-[13px] text-[#C2410C]">{codeError}</p>}
          <PrimaryButton type="submit" className="mt-[24px]">
            Verify &amp; Sign In
          </PrimaryButton>
        </form>
        <ResendRow label="Didn't get the code?" onResend={() => setResent(true)} />
        {resent && <p className="mt-[4px] text-center text-[13px] text-muted">A new code is on its way. Check your spam folder too.</p>}
        <p className="mt-[24px] text-center text-[14px] text-muted">
          Not you?{" "}
          <button type="button" onClick={() => setStep("email")} className="font-medium text-gold-dark hover:underline">
            Use a different email
          </button>
        </p>
      </>
    );
  }

  return (
    <>
      <AuthHeading title="Welcome Back" sub="Sign in to manage your bookings and account" />
      <form onSubmit={sendCode} noValidate className="mt-[36px] space-y-[24px] lg:mt-[clamp(20px,3.6vh,36px)]">
        <div>
          <Field id="login-email" label="Email Address" required error={emailError ?? undefined}>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="john@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(null);
              }}
              aria-invalid={!!emailError}
              aria-describedby={emailError ? "login-email-error" : "login-email-hint"}
              className={inputCls}
            />
          </Field>
          <p id="login-email-hint" className="mt-[8px] text-[13px] text-muted">
            We&apos;ll email you a {CODE_LENGTH}-digit code to sign in. No password needed.
          </p>
          <div className="mt-[16px]">
            <CheckRow checked={remember} onChange={setRemember}>
              Remember me
            </CheckRow>
          </div>
        </div>
        <div>
          <PrimaryButton type="submit">Sign In</PrimaryButton>
          {notice && <Notice>{notice}</Notice>}
        </div>
      </form>

      <SocialSignIn onUnavailable={(p) => setNotice(`Sign in with ${p} isn't connected yet.`)} />

      <p className="mt-[32px] text-center text-[15px] text-muted lg:mt-[clamp(18px,3.2vh,32px)]">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="ml-[4px] font-medium text-gold-dark hover:underline">
          Sign Up
        </Link>
      </p>
    </>
  );
}
