import Link from "next/link";
import { footerMenus, site, socials } from "@/lib/content";
import { Newsletter } from "./newsletter";

const link = "text-body inline-block text-mist transition-all duration-[400ms] hover:translate-x-[5px] hover:text-white";
const list = "flex flex-col items-start gap-7 tab:gap-6 land:gap-5 mob:gap-[18px]";
const title = "mb-[34px] text-[24px] leading-[22px] font-semibold text-mist tab:mb-[30px] tab:text-[22px] land:mb-[26px] land:text-[20px] mob:mb-6";
const [explore, more] = footerMenus;

export function Footer() {
  return (
    <footer className="bg-[url(/images/footer-glow.webp)] bg-[length:100%_100%] bg-no-repeat py-[115px] tab:pt-[100px] tab:pb-20 land:bg-contain land:bg-bottom-left land:pt-20 land:pb-[60px] mob:pt-[60px] mob:pb-10">
      <div className="shell">
        <div className="flex items-center justify-between tab:gap-[60px] land:flex-col land:items-stretch mob:gap-10">
          <div className="w-full max-w-[424px] land:max-w-none">
            <Link href="/#home" aria-label={`${site.name} home`} className="mb-[26px] inline-block font-serif text-[150px] leading-[.807] tracking-[-5.5px] text-white/80 tab:mb-5 tab:text-[100px] tab:tracking-[-2.5px] land:text-[50px] land:tracking-[-1.8px] mob:text-[42px] mob:tracking-[-1px]">{site.wordmark[0]}<span className="mt-[.12em] block text-[.5em] leading-none tracking-[-.02em] italic">{site.wordmark[1]}.</span></Link>
            <p className="text-body text-snow">We speak clear digital marketing, not buzzwords</p>
            <Newsletter />
          </div>
          <nav aria-label="Footer" className="grid w-full max-w-[450px] grid-cols-[1fr_1fr_2.75fr] gap-[60px] tab:max-w-[386px] tab:flex-none tab:gap-5 land:max-w-none mob:grid-cols-[1.5fr_1fr] mob:gap-y-[30px]">
            <div><p className={title}>{explore.title}</p><ul className={list}>{explore.links.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul></div>
            <ul aria-label="Social" className={`${list} pt-14 tab:pt-[52px] land:pt-12 mob:pt-[46px]`}>{socials.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer" className={link}>{l.label}</a></li>)}</ul>
            <div><p className={`${title} whitespace-nowrap`}>{more.title}</p><ul className={list}>{more.links.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul></div>
          </nav>
        </div>
        <div className="mt-10 flex items-end justify-between tab:flex-col tab:items-start tab:gap-[15px] land:mt-[50px]">
          <address className="text-label flex gap-[60px] not-italic tab:gap-10 land:flex-col land:gap-5">
            <p><span className="mb-[5px] block text-mist">Office</span>{site.address.map((l) => <span key={l} className="block">{l}</span>)}</p>
            <p><span className="mb-[5px] block text-mist">Phone</span><a href={`tel:${site.phone}`} className="hover:underline">{site.phone}</a></p>
            <p><span className="mb-[5px] block text-mist">Email</span><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></p>
          </address>
          <p className="text-label text-mist">© Copyright <Link href="/#home" className="font-medium text-white hover:underline">{site.name}</Link></p>
        </div>
      </div>
    </footer>
  );
}
