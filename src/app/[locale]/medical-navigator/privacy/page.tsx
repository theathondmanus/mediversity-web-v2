import type { Metadata } from "next";
import PrivacyDoc from "@/components/medical-navigator/PrivacyDoc";

export const metadata: Metadata = {
  title: "Medical Navigator privacy notice | Mediversity Global",
  robots: { index: true, follow: true },
};

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ from?: string }>;
};

export default async function MedicalNavigatorPrivacyPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { from } = await searchParams;
  const entry = from === "contact" || from === "hero" ? from : undefined;

  return <PrivacyDoc from={entry} key={locale} />;
}
