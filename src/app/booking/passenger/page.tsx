import type { Metadata } from "next";
import { BookingFooter, BookingHeader } from "@/components/booking/BookingChrome";
import { PassengerDetails } from "@/components/booking/PassengerDetails";

export const metadata: Metadata = {
  title: "Passenger Details | Premium Transfers",
  description: "Lead passenger, flight details and special requirements for your chauffeur booking.",
};

export default function PassengerPage() {
  return (
    <>
      <BookingHeader />
      <PassengerDetails />
      <BookingFooter />
    </>
  );
}
