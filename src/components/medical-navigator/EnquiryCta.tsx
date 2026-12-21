"use client";

import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import enquiry from "../../../content/pages/medical-navigator-enquiry.json";
import pageContent from "../../../content/pages/medical-navigator.json";

type Locale = "zh-CN" | "en";

function pick(obj: { "zh-CN": string; en: string }, locale: Locale): string {
  return obj[locale] || obj.en;
}

/**
 * Medical Navigator — enquiry CTA module (bottom of page).
 *
 * Mirrors the 2026-12-21 prototype: white panel with the Microsoft Forms CTA,
 * privacy-notice link, "before you fill in the form" aside, other enquiry
 * channels and the non-urgent alert.
 */
export default function EnquiryCta() {
  const locale = useLocale() as Locale;
  const c = enquiry.contact;

  return (
    <section id="contact" className="scroll-mt-20 bg-[#F5F3EF] py-12 md:py-[68px]">
      <div className="container">
        <FadeIn>
          <div className="grid grid-cols-1 gap-11 rounded-[18px] border border-[#E5E3DE] bg-white p-6 md:p-12 lg:grid-cols-[1.55fr_1fr]">
            {/* Left: CTA */}
            <div>
              <div className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#00438A]">
                {pick(c.label, locale)}
              </div>
              <h2 className="mt-3 font-display text-[31px] font-bold leading-[1.17] tracking-[-0.025em] text-[#0A1628] md:text-[38px]">
                {pick(c.title, locale)}
              </h2>
              <p className="mt-4 max-w-[540px] text-base leading-[1.7] text-[#39485C] md:text-[17px]">
                {pick(c.desc, locale)}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={enquiry.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={pick(c.ariaCta, locale)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[7px] bg-[#00438A] px-6 py-[15px] text-[15px] font-semibold text-white no-underline shadow-[0_4px_10px_#00347218] transition-colors hover:bg-[#003066]"
                >
                  {pick(c.ctaLabel, locale)}
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>

                <Link
                  href="/medical-navigator/privacy?from=contact"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#00438A] underline decoration-1 underline-offset-4 no-underline hover:underline"
                >
                  <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {pick(c.privacyLabel, locale)}
                </Link>
              </div>

              <small className="mt-3.5 block text-sm text-[#48586B]">{pick(c.small, locale)}</small>
            </div>

            {/* Right: before-you-fill-in aside */}
            <aside className="self-center border-t border-[#DCE2EA] pt-6 md:border-l md:border-t-0 md:pl-[38px] md:pt-0">
              <h3 className="text-[19px] font-semibold text-[#0A1628]">{pick(c.asideTitle, locale)}</h3>
              <ul className="mt-3 space-y-3">
                {(c.asideItems[locale] || c.asideItems.en).map((item, i) => (
                  <li key={i} className="flex gap-2 text-[15px] leading-relaxed text-[#39485C]">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#AB771E]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </FadeIn>

        {/* Other enquiries */}
        <FadeIn>
          <div className="mt-8 flex flex-col justify-between gap-5 leading-[2] md:flex-row md:items-center">
            <div>
              <h3 className="text-[19px] font-semibold text-[#0A1628]">{pick(c.otherTitle, locale)}</h3>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[15px]">
                <Link href="/contact" className="text-[#00438A] underline-offset-4 hover:underline">
                  {pick(c.otherOverseas, locale)} →
                </Link>
                <Link href="/contact" className="text-[#00438A] underline-offset-4 hover:underline">
                  {pick(c.otherPartners, locale)} →
                </Link>
              </div>
            </div>
            <div className="text-[15px] text-[#0A1628]">
              <a
                href={`mailto:${pageContent.contact.email}`}
                className="text-[#00438A] underline-offset-4 hover:underline"
              >
                {pageContent.contact.email}
              </a>
              <br />
              <a
                href={`tel:${pageContent.contact.phone.replace(/\s|\(|\)/g, "")}`}
                className="text-[#00438A] underline-offset-4 hover:underline"
              >
                {pick(c.phoneLabel, locale)}
              </a>
            </div>
          </div>
        </FadeIn>

        <p className="mt-4 border-t border-[#D4D5D7] pt-5 text-sm text-[#39485C]">
          {pick(c.alert, locale)}
        </p>
      </div>
    </section>
  );
}
