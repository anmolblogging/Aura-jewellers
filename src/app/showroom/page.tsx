import type { Metadata } from "next";
import { SHOWROOM_BLURB, ShowroomPage } from "@/components/ShowroomPage";

export const metadata: Metadata = {
  title: "The Vault Collection | Fraser & Hawes",
  description: SHOWROOM_BLURB.all,
};

export default function Showroom() {
  return <ShowroomPage slug="all" />;
}
