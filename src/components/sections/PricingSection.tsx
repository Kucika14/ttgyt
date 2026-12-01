import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { pricingSection } from "@/content";

export function PricingSection() {
  return (
    <SectionWrapper id="pricing" aria-labelledby="pricing-heading">
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="pricing-heading"
          className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {pricingSection.heading}
        </h2>
      </div>

      <ul
        className="divide-border border-border mx-auto mt-10 max-w-sm divide-y rounded-xl border"
        role="list"
      >
        {pricingSection.items.map(({ duration, price }) => (
          <li key={duration} className="flex items-center justify-between px-6 py-4">
            <span className="text-muted-foreground text-sm">{duration}</span>
            <span className="text-foreground text-lg font-semibold">{price}</span>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
