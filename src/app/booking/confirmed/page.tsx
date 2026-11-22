import type { Metadata } from "next";
import { BookingFooter, BookingHeader } from "@/components/booking/BookingChrome";
import { BookingConfirmed } from "@/components/booking/BookingConfirmed";

export const metadata: Metadata = {
  title: "Booking Confirmed | Premium Transfers",
  description: "Your multi-day chauffeur booking reference, itinerary and payment summary.",
};

export default function ConfirmedPage() {
  return (
    <>
      <div className="print:hidden">
        <BookingHeader />
      </div>
      <BookingConfirmed />
      <div className="print:hidden">
        <BookingFooter />
      </div>
    </>
  );
}
