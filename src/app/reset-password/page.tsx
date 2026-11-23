import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthUI";
import { ResetPassword } from "@/components/auth/EmailFlows";

export const metadata: Metadata = { title: "Reset Password | Premium Transfers", description: "Choose a new password for your account." };

export default function Page() {
  return (
    <AuthShell image="/images/auth/login.jpg">
      <Suspense>
        <ResetPassword />
      </Suspense>
    </AuthShell>
  );
}
