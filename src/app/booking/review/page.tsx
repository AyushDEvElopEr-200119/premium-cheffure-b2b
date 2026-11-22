import type { Metadata } from "next";
import { BookingFooter, BookingHeader } from "@/components/booking/BookingChrome";
import { ReviewPay } from "@/components/booking/ReviewPay";

export const metadata: Metadata = {
  title: "Review & Pay | Premium Transfers",
  description: "Review your multi-day chauffeur itinerary, pricing and deposit.",
};

export default function ReviewPage() {
  return (
    <>
      <BookingHeader />
      <ReviewPay />
      <BookingFooter />
    </>
  );
}
