import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFooter, BookingHeader } from "@/components/booking/BookingChrome";
import { MultiDayBooking } from "@/components/booking/MultiDayBooking";

export const metadata: Metadata = {
  title: "Plan Your Multi-Day Trip | Premium Transfers",
  description: "Set your dates, pickup location, and build your day-by-day chauffeur itinerary.",
};

export default function MultiDayPage() {
  return (
    <>
      <BookingHeader />
      {/* Suspense is required because the form reads ?pickup=&pax=&start= from the URL. The stepper lives inside, so it can show itinerary progress. */}
      <Suspense>
        <MultiDayBooking />
      </Suspense>
      <BookingFooter />
    </>
  );
}
