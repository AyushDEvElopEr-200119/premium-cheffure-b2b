import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFooter, BookingHeader } from "@/components/booking/BookingChrome";
import { TransferVehicles } from "@/components/booking/TransferVehicles";

export const metadata: Metadata = {
  title: "Choose Your Vehicle | Premium Transfers",
  description: "Fixed one-way chauffeur prices for every vehicle in our fleet.",
};

export default function TransferPage() {
  return (
    <>
      <BookingHeader />
      <Suspense fallback={<main className="min-h-[70vh] bg-[#F8F8F7]" />}>
        <TransferVehicles />
      </Suspense>
      <BookingFooter />
    </>
  );
}
