import Link from "next/link";
import { ServiceIcon } from "@/components/art/service-icon";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="scroll-mt-[140px] tab:scroll-mt-[100px] pb-[var(--section)]">
      <div className="shell">
        <div data-reveal className="mb-[var(--head-gap)] flex items-center justify-between land:flex-col land:items-start land:gap-5">
          <h2 className="text-h3 text-snow">What <span className="accent">You</span> get</h2>
          <p className="text-body max-w-[350px] text-snow">Pick one digital service or combine all four into a single growth plan.</p>
        </div>
        <ServiceGrid />
      </div>
    </section>
  );
}

export function ServiceGrid() {
  return (
    <div className="grid grid-cols-4 gap-5 tab:grid-cols-2 land:grid-cols-1">
      {services.map((s) => (
        <div key={s.slug} data-reveal>
          <Link href="/#contact" className="group relative block h-full overflow-hidden rounded-[20px] bg-[linear-gradient(120deg,#7d88ff,#29339700_31%,#29339700)] p-px transition-shadow duration-[400ms] hover:shadow-[0_4px_10px_#4555fd66]">
            <div className="relative isolate flex h-full flex-col justify-between gap-[70px] overflow-hidden rounded-[20px] bg-card px-[18px] pt-[98px] pb-[18px] tab:gap-[60px] land:gap-10 mob:gap-[30px]">
              <span className="absolute -top-[52px] -left-[22px] -z-10 h-[78px] w-[300px] origin-left rotate-45 bg-[linear-gradient(90deg,#8590ff,#4f5efdcc_38%,#4555fd00_92%)] opacity-85 blur-[14px]" />
              <span className="absolute -top-[30px] -left-[30px] -z-10 size-[110px] rounded-full bg-[#7d88ff]/60 blur-[26px]" />
              <span className="absolute top-[95px] left-1/2 -z-10 h-[190px] w-[130px] -translate-x-1/2 rounded-full bg-blue/50 blur-[44px]" />
              <ServiceIcon name={s.icon} className="mx-auto w-20 transition-transform duration-[400ms] ease-out group-hover:scale-115" />
              <div>
                <h3 className="text-h5 mb-1.5 max-w-[190px] text-white transition-colors duration-[400ms] group-hover:text-blue tab:max-w-[200px] land:max-w-none">{s.title}</h3>
                <p className="text-body max-w-[234px] font-outfit text-snow/60 land:max-w-none">{s.summary}</p>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
