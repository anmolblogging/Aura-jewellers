import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORY_INDEX, type Category } from "@/lib/aura-data";
import { SHOWROOM_BLURB, SHOWROOM_TITLE, ShowroomPage } from "@/components/ShowroomPage";

type Props = { params: Promise<{ category: string }> };

const isCategory = (s: string): s is Category => CATEGORY_INDEX.some((c) => c.id === s);

export function generateStaticParams() {
  return CATEGORY_INDEX.map((c) => ({ category: c.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};
  return {
    title: `${SHOWROOM_TITLE[category]} | The Vault Collection | Fraser & Hawes`,
    description: SHOWROOM_BLURB[category],
  };
}

/** One category of the showroom: where "View all" on that tab leads */
export default async function ShowroomCategory({ params }: Props) {
  const { category } = await params;
  if (!isCategory(category)) notFound();
  return <ShowroomPage slug={category} />;
}
