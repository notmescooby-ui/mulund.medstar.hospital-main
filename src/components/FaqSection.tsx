import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export type FaqEntry = {
  q: string;
  a: string;
};

export function FaqSection({
  eyebrow,
  title,
  items,
  softBg = true,
}: {
  eyebrow: string;
  title: string;
  items: ReadonlyArray<FaqEntry>;
  softBg?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <section className={`${softBg ? "bg-soft" : ""} py-16 lg:py-20`}>
      <div className="container-px mx-auto max-w-3xl">
        <Reveal className="space-y-3 mb-8 text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight leading-tight">
            {title}
          </h2>
        </Reveal>
        <div className="space-y-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q} className="rounded-2xl border bg-card shadow-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <span className="font-semibold text-sm sm:text-base text-navy">{item.q}</span>
                  <ChevronDown
                    className={`size-5 text-teal transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
