import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types/property";

interface FaqSectionProps {
  items: FaqItem[];
}

export function FaqSection({ items }: FaqSectionProps) {
  return (
    <section
      id="faq"
      className="bg-background py-12 md:py-16 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-7">
        <div className="max-w-2xl space-y-2.5">
          <span className="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
            Tanya Jawab KPR FLPP
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-snug">
            Pertanyaan yang Sering Diajukan Calon Pembeli
          </h2>
        </div>

        <div className="max-w-3xl divide-y divide-outline-variant rounded-3xl border border-outline-variant bg-surface-container-lowest shadow-xs overflow-hidden">
          {items.map((item) => (
            <details key={item.id} className="group">
              <summary className="min-h-12 list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-bold text-on-surface hover:text-primary transition [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 text-primary shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-4 text-sm text-on-surface-variant leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
