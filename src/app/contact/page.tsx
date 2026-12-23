import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ContactClient } from "@/components/ContactClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact us | Fraser & Hawes",
  description:
    "Write to Fraser & Hawes, silversmiths since 1869, and a member of the workshop will reply.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <ContactClient />
      <Footer />
    </>
  );
}
