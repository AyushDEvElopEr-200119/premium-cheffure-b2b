import type { Metadata } from "next";
import { BookingFooter, BookingHeader, BookingStepper } from "@/components/booking/BookingChrome";
import { VehicleSelection } from "@/components/booking/VehicleSelection";

export const metadata: Metadata = {
  title: "Choose Your Vehicle | Premium Transfers",
  description: "Compare chauffeur vehicles side by side with transparent, fixed pricing.",
};

export default function VehiclePage() {
  return (
    <>
      <BookingHeader />
      <BookingStepper current={2} />
      <VehicleSelection />
      <BookingFooter />
    </>
  );
}
