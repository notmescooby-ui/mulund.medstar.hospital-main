import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock,
  HeartHandshake,
  ShieldCheck,
  UserCheck,
  Wallet,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { INSURER_PROFILES } from "@/lib/site";
import { breadcrumbSchema, buildPageHead, webPageSchema } from "@/lib/seo";
import { Reveal } from "@/components/Reveal";
import { FaqSection, type FaqEntry } from "@/components/FaqSection";

export const Route = createFileRoute("/insurance")({
  head: () =>
    buildPageHead({
      title: "Insurance, Ayushman Bharat (PMJAY) & Cashless — Medstar Hospital",
      description:
        "Cashless insurance at Medstar Hospital with Ayushman Bharat (AB-PMJAY), MJPJAY, Mediassist, Tata AIG, Bajaj Allianz, ACKO, Care Health, Heritage, SBI, and AKNA.",
      path: "/insurance",
      ogTitle: "Insurance Partners & Ayushman Bharat — Medstar Hospital",
      ogDescription:
        "Cashless treatment, eligibility details, and fast TPA pre-authorisation at Medstar Hospital Mulund West.",
      jsonLd: [
        webPageSchema(
          "WebPage",
          "Insurance, Ayushman Bharat & Cashless Treatment — Medstar Hospital",
          "Cashless health insurance, Ayushman Bharat AB-PMJAY, MJPJAY, and TPA empanelment at Medstar Multispeciality Hospital and ICU.",
          "/insurance",
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insurance", path: "/insurance" },
        ]),
      ],
    }),
  component: InsurancePage,
});

const BENEFIT_ICONS = [Wallet, Clock, HeartHandshake, ShieldCheck, Building2, BadgeCheck] as const;

function InsurancePage() {
  const { t } = useTranslation();
  const benefits = t("insurance.benefits", {
    returnObjects: true,
  }) as Array<{ title: string; body: string }>;
  const faqs = t("insurance.faqs", { returnObjects: true }) as FaqEntry[];

  return (
    <div className="overflow-x-hidden">
      <section className="bg-hero">
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-5">
          <Reveal immediate>
            <span className="eyebrow">{t("insurance.eyebrow")}</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight">
              {t("insurance.title")}{" "}
              <span className="italic font-normal text-teal">{t("insurance.titleItalic")}</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              {t("insurance.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-20">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight leading-tight">
            {t("insurance.partnersTitle")}
          </h2>
          <p className="text-muted-foreground">{t("insurance.partnersSubtitle")}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSURER_PROFILES.map((ins, i) => {
            const description = t(`insurance.details.${ins.id}.description`);
            const eligibility = t(`insurance.details.${ins.id}.eligibility`);
            return (
              <Reveal key={ins.id} delay={(i % 3) * 60}>
                <article
                  className={`group rounded-2xl border p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all h-full flex flex-col justify-between gap-4 ${
                    ins.isGovtScheme ? "bg-teal/5 border-teal/30" : "bg-card"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`grid place-items-center size-12 rounded-2xl shrink-0 transition-all ${
                          ins.isGovtScheme
                            ? "bg-teal text-white"
                            : "bg-navy/5 text-navy group-hover:bg-navy group-hover:text-white"
                        }`}
                      >
                        <ShieldCheck className="size-6" />
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border text-navy">
                        {t("insurance.cashlessApproved")}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-navy">{ins.name}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {description}
                    </p>
                  </div>

                  <div className="pt-4 border-t space-y-3">
                    <div className="flex items-start gap-2 text-xs">
                      <UserCheck className="size-4 text-teal shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold uppercase tracking-wider text-navy block">
                          {t("insurance.eligibilityLabel")}
                        </span>
                        <span className="text-muted-foreground leading-relaxed block mt-0.5">
                          {eligibility}
                        </span>
                      </div>
                    </div>

                    {ins.isGovtScheme && (
                      <Link
                        to="/pmjay"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal hover:gap-2.5 transition-all"
                      >
                        {t("home.pmjayCta")} <ArrowRight className="size-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal className="text-center mb-12 space-y-3">
            <span className="eyebrow">{t("insurance.benefitsEyebrow")}</span>
            <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight leading-tight">
              {t("insurance.benefitsTitle")}
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
              return (
                <Reveal key={b.title} delay={(i % 3) * 70}>
                  <div className="h-full rounded-2xl border bg-card p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all">
                    <div className="grid place-items-center size-12 rounded-xl bg-navy text-white shadow-soft mb-4">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="font-display font-semibold text-navy">{b.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{b.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection
        eyebrow={t("insurance.faqEyebrow")}
        title={t("insurance.faqTitle")}
        items={faqs}
        softBg={false}
      />

      <section className="container-px mx-auto max-w-7xl pb-20">
        <div className="rounded-[2rem] bg-navy p-10 sm:p-14 text-white text-center shadow-elegant relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative space-y-5 max-w-xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight leading-tight">
              {t("insurance.ctaTitle")}
            </h2>
            <p className="opacity-90 max-w-md mx-auto text-sm leading-relaxed">
              {t("insurance.ctaBody")}
            </p>
            <div className="pt-2">
              <Link to="/contact" className="btn-ghost bg-white text-navy">
                {t("insurance.ctaBtn")} <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
