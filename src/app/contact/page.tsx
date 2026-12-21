import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ContactClient } from "@/components/ContactClient";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Visit the salon | Ambar House",
  description:
    "Visit Ambar House at Villa 21, Al Wasl Road, Jumeirah 1, Dubai. Book a private viewing or enquire about fine jewellery and independent watches.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <ContactClient />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
