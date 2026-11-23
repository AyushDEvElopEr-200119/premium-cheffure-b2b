"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PASSWORD_MIN, STRENGTH_LABEL, isEmail, passwordStrength } from "@/lib/auth";
import { AuthHeading, CheckRow, Field, Notice, PasswordInput, PrimaryButton, SocialSignIn, inputCls } from "./AuthUI";

type Form = { firstName: string; lastName: string; email: string; phone: string; password: string; confirm: string; terms: boolean; marketing: boolean };
type Errors = Partial<Record<keyof Form, string>>;

function validate(f: Form): Errors {
  const e: Errors = {};
  if (!f.firstName.trim()) e.firstName = "Enter your first name";
  if (!f.lastName.trim()) e.lastName = "Enter your last name";
  if (!isEmail(f.email)) e.email = "Enter a valid email address";
  if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number";
  if (f.password.length < PASSWORD_MIN) e.password = `Use at least ${PASSWORD_MIN} characters`;
  if (!f.confirm) e.confirm = "Confirm your password";
  else if (f.confirm !== f.password) e.confirm = "Passwords don't match";
  if (!f.terms) e.terms = "Please accept the Terms of Service and Privacy Policy";
  return e;
}

const STRENGTH_COLOR = ["bg-[#DC6B4A]", "bg-[#DC6B4A]", "bg-[#E0A93B]", "bg-gold", "bg-[#16A34A]"];

export function SignUpForm() {
  const router = useRouter();
  const [f, setF] = useState<Form>({ firstName: "", lastName: "", email: "", phone: "", password: "", confirm: "", terms: false, marketing: false });
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    const next = { ...f, [k]: v };
    setF(next);
    if (tried) setErrors(validate(next));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) return document.getElementById(`su-${first}`)?.focus();
    // Next step of the flow: confirm the email address with a 6-digit code.
    router.push(`/verify-email?${new URLSearchParams({ email: f.email.trim(), name: `${f.firstName.trim()} ${f.lastName.trim()}` })}`);
  };

  const strength = passwordStrength(f.password);
  const text = (k: "firstName" | "lastName" | "email" | "phone", label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <Field id={`su-${k}`} label={label} required error={errors[k]}>
      <input
        id={`su-${k}`}
        value={f[k]}
        onChange={(e) => set(k, e.target.value)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `su-${k}-error` : undefined}
        className={inputCls}
        {...props}
      />
    </Field>
  );

  return (
    <>
      <AuthHeading title="Create Your Account" sub="Join Premium Transfers for seamless luxury travel" />
      <form onSubmit={submit} noValidate className="mt-[36px] space-y-[24px]">
        <div className="grid gap-[24px] sm:grid-cols-2 sm:gap-[20px]">
          {text("firstName", "First Name", { autoComplete: "given-name", placeholder: "John" })}
          {text("lastName", "Last Name", { autoComplete: "family-name", placeholder: "Doe" })}
        </div>
        {text("email", "Email Address", { type: "email", autoComplete: "email", placeholder: "john@company.com" })}
        {text("phone", "Phone Number", { type: "tel", autoComplete: "tel", placeholder: "+44 7700 900000" })}
        <Field id="su-password" label="Password" required error={errors.password}>
          <PasswordInput id="su-password" value={f.password} onChange={(v) => set("password", v)} placeholder={`Min. ${PASSWORD_MIN} characters`} autoComplete="new-password" invalid={!!errors.password} />
          {f.password && (
            <div className="mt-[8px] flex items-center gap-[10px]" aria-live="polite">
              <div className="flex flex-1 gap-[4px]">
                {[1, 2, 3, 4].map((n) => (
                  <span key={n} className={`h-[4px] flex-1 rounded-full ${n <= strength ? STRENGTH_COLOR[strength] : "bg-line"}`} />
                ))}
              </div>
              <span className="w-[64px] text-right text-[12px] text-muted">{STRENGTH_LABEL[strength]}</span>
            </div>
          )}
        </Field>
        <Field id="su-confirm" label="Confirm Password" required error={errors.confirm}>
          <PasswordInput id="su-confirm" value={f.confirm} onChange={(v) => set("confirm", v)} placeholder="••••••••" autoComplete="new-password" invalid={!!errors.confirm} />
        </Field>

        <div className="space-y-[14px]">
          <div>
            <CheckRow checked={f.terms} onChange={(v) => set("terms", v)} invalid={!!errors.terms}>
              I agree to the{" "}
              <Link href="#" className="font-medium text-gold-dark hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="font-medium text-gold-dark hover:underline">
                Privacy Policy
              </Link>
            </CheckRow>
            {errors.terms && <p className="mt-[6px] pl-[28px] text-[13px] text-[#C2410C]">{errors.terms}</p>}
          </div>
          <CheckRow checked={f.marketing} onChange={(v) => set("marketing", v)}>
            <span className="text-[13px] text-[#3D3833]">Send me booking confirmations and offers via email</span>
          </CheckRow>
        </div>

        <div className="pt-[4px]">
          <PrimaryButton type="submit">Create Account</PrimaryButton>
          {notice && <Notice>{notice}</Notice>}
        </div>
      </form>

      <SocialSignIn onUnavailable={(p) => setNotice(`Sign up with ${p} isn't connected yet.`)} />

      <p className="mt-[32px] text-center text-[15px] text-muted">
        Already have an account?{" "}
        <Link href="/login" className="ml-[4px] font-medium text-gold-dark hover:underline">
          Sign In
        </Link>
      </p>
    </>
  );
}
