import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { ContactForm } from "./contact-form";
import { SectionTitle } from "./section-title";

const details = [
  { icon: Phone, label: "Phone", text: site.phone, href: `tel:${site.phone}` },
  { icon: Mail, label: "Email", text: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Address", text: site.address.join(" "), href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(" "))}` },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-[140px] tab:scroll-mt-0 land:scroll-mt-6 pb-[var(--section)] tab:pt-[var(--section)] tab:pb-0">
      <div className="shell">
        <SectionTitle text="Book a call or ask for a free digital growth plan.">Let&apos;s talk <span className="accent">about growth</span></SectionTitle>
        <div data-reveal className="mx-auto max-w-[780px] rounded-[20px] bg-card p-10 land:p-5"><ContactForm /></div>
        <ul className="mx-auto mt-5 grid max-w-[780px] grid-cols-3 gap-5 land:grid-cols-1 land:gap-3">
          {details.map(({ icon: Icon, label, text, href }) => (
            <li key={label} data-reveal>
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="flex h-full flex-col gap-4 rounded-[20px] border border-card bg-card p-5 transition-colors duration-[400ms] hover:border-blue land:flex-row land:items-center">
                <span className="flex size-[38px] flex-none items-center justify-center rounded-full bg-blue"><Icon className="size-[18px]" aria-hidden /></span>
                <span className="text-label"><span className="mb-1 block text-mist">{label}</span><span className="block leading-[1.4] text-snow">{text}</span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
