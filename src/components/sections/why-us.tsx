import { FounderArt } from "@/components/art/founder-art";
import { LogoMark } from "@/components/ui/icons";
import { founderCards } from "@/lib/content";

export function WhyUs() {
  return (
    <section id="about" className="land:scroll-mt-6 py-[var(--section)]">
      <div className="shell">
        <div data-reveal className="mb-[var(--head-gap-lg)] flex items-start justify-between land:flex-col land:items-center land:gap-5">
          <div className="flex w-full max-w-[280px] items-center gap-[22px] land:max-w-[220px] land:justify-center">
            <LogoMark className="size-12 flex-none tab:size-11 land:size-10" />
            <p className="text-md max-w-[120px] font-medium text-mist">Why Choose Us</p>
          </div>
          <h2 className="text-h3 max-w-[680px] text-right indent-[94px] text-snow tab:max-w-[470px] land:max-w-none land:text-center land:indent-0">
            One team for your <span className="accent">SEO, ads and social,</span> working together to help your business <span className="accent">Grow Online.</span>
          </h2>
        </div>
        <div className="grid grid-cols-12 gap-5 land:grid-cols-1">
          {founderCards.map((c, i) => (
            <article key={c.title} data-reveal className={`relative isolate flex flex-col justify-between overflow-hidden rounded-[20px] bg-card p-[25px] tab:px-5 land:col-span-1 land:px-[15px] ${i === 0 || i === 3 ? "col-span-7" : "col-span-5"}`}>
              <FounderArt art={c.art} />
              <div className="mt-4 max-w-[387px]"><h3 className="text-h5 mb-1.5 text-snow">{c.title}</h3><p className="text-body text-mist">{c.text}</p></div>
              <span className="orb -top-[84px] -right-[45px] size-[324px]" /><span className="orb -bottom-[92px] -left-24 size-[324px]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
