import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthUI";
import { SignUpForm } from "@/components/auth/SignUpForm";

export const metadata: Metadata = { title: "Create Account | Premium Transfers", description: "Create a Premium Transfers account for faster chauffeur bookings." };

export default function SignUpPage() {
  return (
    <AuthShell image="/images/auth/signup.jpg" legal={false}>
      <SignUpForm />
    </AuthShell>
  );
}
