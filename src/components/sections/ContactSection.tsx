import { contactSection } from "@/content";

export function ContactSection() {
  const { contact } = contactSection;

  return (
    <section
      id="contact"
      aria-label="Elérhetőség"
      className="w-full bg-[oklch(0.95_0.04_255)] py-16 sm:py-20"
    >
      {/* Kapcsolati adatok – szűkített */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <address className="mx-auto mt-0 grid max-w-3xl gap-8 not-italic sm:grid-cols-2">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-primary text-sm font-semibold tracking-wide uppercase">
              {contactSection.emailLabel}
            </span>
            <a
              href={contact.emailHref}
              className="text-foreground hover:text-primary focus-visible:ring-ring rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              {contact.email}
            </a>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-primary text-sm font-semibold tracking-wide uppercase">
              {contactSection.phoneLabel}
            </span>
            <a
              href={contact.phoneHref}
              className="text-foreground hover:text-primary focus-visible:ring-ring rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              {contact.phone}
            </a>
          </div>

          <div className="flex flex-col items-center gap-2 text-center sm:col-span-2">
            <span className="text-primary text-sm font-semibold tracking-wide uppercase">
              {contactSection.areaLabel}
            </span>
            <p className="text-foreground text-sm">{contact.areaServed}</p>
          </div>
        </address>
      </div>
    </section>
  );
}
