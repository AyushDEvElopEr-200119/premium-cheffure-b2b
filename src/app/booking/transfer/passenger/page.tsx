import type { Metadata } from "next";
import { BookingFooter, BookingHeader } from "@/components/booking/BookingChrome";
import { TransferPassenger } from "@/components/booking/TransferPassenger";

export const metadata: Metadata = {
  title: "Passenger Information | Premium Transfers",
  description: "Passenger contact details, amenities and flight tracking for your chauffeur transfer.",
};

export default function TransferPassengerPage() {
  return (
    <>
      <BookingHeader />
      <TransferPassenger />
      <BookingFooter />
    </>
  );
}
