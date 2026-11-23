import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthUI";
import { ForgotPassword } from "@/components/auth/EmailFlows";

export const metadata: Metadata = { title: "Forgot Password | Premium Transfers", description: "Reset your Premium Transfers password." };

export default function Page() {
  return (
    <AuthShell image="/images/auth/login.jpg">
      <Suspense>
        <ForgotPassword />
      </Suspense>
    </AuthShell>
  );
}
