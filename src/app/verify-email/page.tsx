import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthUI";
import { VerifyEmail } from "@/components/auth/EmailFlows";

export const metadata: Metadata = { title: "Verify Your Email | Premium Transfers", description: "Confirm your email address to activate your account." };

export default function Page() {
  return (
    <AuthShell image="/images/auth/signup.jpg">
      <Suspense>
        <VerifyEmail />
      </Suspense>
    </AuthShell>
  );
}
