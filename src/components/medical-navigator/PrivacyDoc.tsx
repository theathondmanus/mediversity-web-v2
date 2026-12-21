"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import doc from "../../../content/pages/medical-navigator-privacy.json";
import enquiry from "../../../content/pages/medical-navigator-enquiry.json";

type Locale = "zh-CN" | "en";
type Entry = "hero" | "contact";

const STORAGE_KEY = "mn_privacy_from";

interface PrivacyDocProps {
  /** Entry point passed by the query string ("hero" | "contact"). */
  from?: Entry;
}

/**
 * Medical Navigator — dedicated privacy notice (V1.0, 2026-12-21).
 *
 * Mirrors the prototype: intro band, sticky "on this page" rail with print
 * button, numbered sections, and closing actions (back link + enquiry CTA).
 */
export default function PrivacyDoc({ from }: PrivacyDocProps) {
  const locale = useLocale() as Locale;
  const d = locale === "zh-CN" ? doc["zh-CN"] : doc.en;

  // The header language switch drops the query string, so remember the entry
  // point for the rest of the visit and use it when `from` is absent.
  const [entry, setEntry] = useState<Entry>(from ?? "hero");

  useEffect(() => {
    if (from) {
      setEntry(from);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, from);
      } catch {
        /* storage unavailable */
      }
      return;
    }
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved === "hero" || saved === "contact") setEntry(saved);
    } catch {
      /* storage unavailable */
    }
  }, [from]);

  const backHref = entry === "contact" ? "/medical-navigator#contact" : "/medical-navigator";

  return (
    <>
      {/* ── Intro band ── */}
      <div className="bg-[#EEF4FA] pb-11 pt-[108px]">
        <div className="container">
          <div className="mb-[27px] flex flex-wrap items-center justify-between gap-4">
            <Link
              href={backHref}
              className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-[#00438A] underline-offset-4 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {d.backLabel}
            </Link>
          </div>

          <h1 className="max-w-[1050px] font-display text-[36px] font-bold leading-[1.17] tracking-[-0.025em] text-[#0A1628] md:text-[48px] lg:text-[60px]">
            {d.title}
          </h1>
          <p className="mt-[18px] max-w-[730px] text-[17px] leading-[1.7] text-[#39485C] md:text-[18px]">
            {d.intro}
          </p>
          <span className="mt-4 inline-block max-w-full rounded-[3px] bg-[#FFF0CD] px-2.5 py-1.5 text-sm leading-[1.55] text-[#674711]">
            {d.version}
          </span>
        </div>
      </div>

      {/* ── Body: rail + sections ── */}
      <div className="container grid grid-cols-1 gap-8 py-8 md:pb-24 md:pt-14 lg:grid-cols-[29%_1fr] lg:gap-[7%]">
        <aside className="self-start border-b border-[#DCE2EA] pb-6 lg:sticky lg:top-[108px] lg:max-h-[calc(100vh-130px)] lg:overflow-auto lg:border-b-0 lg:pb-0">
          <h3 className="mb-3.5 ml-3 text-[13px] font-bold uppercase tracking-[0.14em] text-[#00438A]">
            {d.tocTitle}
          </h3>
          <nav className="space-y-0.5">
            {d.sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex min-h-[46px] items-center gap-3 rounded-md px-3 py-2.5 text-[15px] text-[#34445A] no-underline transition-colors hover:bg-[#E0EBF8]"
              >
                <b className="font-sans text-sm font-semibold tracking-[0.06em] text-[#806020]">{s.num}</b>
                {s.heading}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => window.print()}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 px-3 text-[15px] font-semibold text-[#00438A]"
          >
            {d.printLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </aside>

        <article className="min-w-0 max-w-[755px]">
          {d.sections.map((s, idx) => (
            <section
              key={s.id}
              id={s.id}
              className={`scroll-mt-[115px] ${idx < d.sections.length - 1 ? "mb-8 border-b border-[#DCE2EA] pb-8" : "pb-8"}`}
            >
              <h2 className="flex items-baseline gap-4 font-display text-[25px] font-bold leading-[1.17] tracking-[-0.025em] text-[#0A1628] md:text-[28px]">
                <b className="font-sans text-sm font-semibold tracking-[0.06em] text-[#806020] md:text-base">
                  {s.num}
                </b>
                {s.heading}
              </h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-base leading-[1.75] text-[#39485C] md:text-[17px] md:leading-[1.7]">
                  {"lead" in p && p.lead ? <strong className="text-[#0A1628]">{p.lead}</strong> : null}
                  {p.text}
                </p>
              ))}
            </section>
          ))}

          {/* Closing actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={backHref}
              className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-[#00438A] underline-offset-4 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {d.backLabel}
            </Link>
            <a
              href={enquiry.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={d.ctaLabel}
              className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[7px] bg-[#00438A] px-6 py-[15px] text-[15px] font-semibold text-white no-underline shadow-[0_4px_10px_#00347218] transition-colors hover:bg-[#003066]"
            >
              {d.ctaLabel}
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </>
  );
}
