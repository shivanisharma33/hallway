import { ContactForm } from "./contact-form";
import { SectionTitle } from "./section-title";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-[140px] tab:scroll-mt-0 land:scroll-mt-6 pb-[var(--section)] tab:pt-[var(--section)] tab:pb-0">
      <div className="shell">
        <SectionTitle text="Book a call or ask for a free digital growth plan.">Let&apos;s talk <span className="accent">about growth</span></SectionTitle>
        <div data-reveal className="mx-auto max-w-[780px] rounded-[20px] bg-card p-10 land:p-5"><ContactForm /></div>
      </div>
    </section>
  );
}
