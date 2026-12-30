"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Mail, Menu, Phone, X } from "lucide-react";
import { SecondaryButton } from "@/components/ui/buttons";
import { SweptArrow, Wordmark } from "@/components/ui/icons";
import { mainNav, site, socials } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

/** Mobile menu rows rise in one after another. */
const rows = { open: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } }, closed: {} };
const row = { open: { opacity: 1, y: 0, transition: { duration: 0.5, ease } }, closed: { opacity: 0, y: 24 } };

export function Navbar() {
  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", onKey);
    // Highlights the menu link of the section crossing the middle of the screen.
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-50% 0px -50% 0px" });
    mainNav.forEach((l) => { const el = document.getElementById(l.href.slice(2)); if (el) spy.observe(el); });
    return () => { window.removeEventListener("keydown", onKey); spy.disconnect(); };
  }, []);

  // While the mobile menu covers the page, the page behind it can't scroll or take focus.
  useEffect(() => {
    if (!menu) return;
    const behind = document.querySelectorAll("main, footer");
    const desktop = window.matchMedia("(min-width: 992px)");
    const close = () => setMenu(false);
    document.body.style.overflow = "hidden";
    behind.forEach((el) => el.setAttribute("inert", ""));
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => el.removeAttribute("inert"));
      desktop.removeEventListener("change", close);
    };
  }, [menu]);

  const tone = (href: string) => (href === `/#${active}` ? "text-white" : "text-mist");
  const item = "text-label transition-colors duration-[400ms] hover:text-white";

  return (
    <header className="fixed inset-x-0 top-8 z-50 px-[15px] tab:top-0 tab:px-0">
      <nav aria-label="Main" className="relative mx-auto flex h-[67px] max-w-[1180px] items-center justify-between rounded-[33px] bg-[#fef9ff1a] pr-[6.5px] pl-[15.5px] tab:max-w-none tab:rounded-none tab:px-[15px] land:h-[58px]">
        <div className="absolute inset-0 -z-10 rounded-[33px] backdrop-blur-[10px] tab:rounded-none tab:bg-black/10" />

        <Link href="/#home" aria-label={`${site.name} home`} className="flex items-center text-[25px] land:text-[23px]">
          <Wordmark />
        </Link>

        <div className="absolute left-[355px] flex items-center gap-6 tab:hidden max-[1200px]:left-[30%]">
          {mainNav.map((l) => <Link key={l.href} href={l.href} className={`${item} ${tone(l.href)}`}>{l.label}</Link>)}
        </div>

        <div className="flex items-center gap-5 land:gap-[15px]">
          <SecondaryButton href="/#contact" className="land:hidden">Book a Call</SecondaryButton>
          <button onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? "Close menu" : "Open menu"} className="hidden size-[42px] items-center justify-center tab:flex">
            {menu ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </nav>

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {menu && (
            <motion.div id="mobile-menu" className="fixed inset-x-0 top-0 -z-10 hidden h-dvh overflow-x-hidden overflow-y-auto bg-ink tab:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }}>
              <motion.div variants={rows} initial="closed" animate="open" className="relative isolate flex min-h-full flex-col justify-between gap-10 overflow-hidden px-[15px] pt-[91px] pb-8 land:pt-[74px]">
                <ul>
                  {mainNav.map((l) => {
                    const on = l.href === `/#${active}`;
                    return (
                      <motion.li key={l.href} variants={row} className="border-b border-white/10">
                        <Link href={l.href} onClick={() => setMenu(false)} aria-current={on ? "true" : undefined} className={`flex items-center justify-between py-[clamp(10px,1.9dvh,18px)] text-[clamp(26px,4.4dvh,36px)] leading-[1.15] font-medium tracking-[-.02em] transition-colors active:text-blue-soft ${on ? "text-white" : "text-snow/70"}`}>
                          {l.label}
                          <span className={`flex size-10 flex-none items-center justify-center rounded-full border ${on ? "border-blue bg-blue text-white" : "border-white/15 text-snow/70"}`}><SweptArrow className="size-3" /></span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
                <motion.div variants={row} className="flex flex-col gap-5">
                  <SecondaryButton href="/#contact" className="w-full justify-center tab:hidden land:inline-flex land:py-[15px]" onClick={() => setMenu(false)}>Book a Call</SecondaryButton>
                  <div className="grid grid-cols-2 gap-2.5 text-[15px] leading-[1.3] text-snow mob:grid-cols-1">
                    <a href={`tel:${site.phone}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-card/80 p-3"><span className="flex size-9 flex-none items-center justify-center rounded-full bg-blue"><Phone className="size-4" aria-hidden /></span>{site.phone}</a>
                    <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-card/80 p-3"><span className="flex size-9 flex-none items-center justify-center rounded-full bg-blue"><Mail className="size-4" aria-hidden /></span>{site.email}</a>
                  </div>
                  <ul aria-label="Social" className="flex flex-wrap justify-between gap-x-4 text-[15px] text-mist">
                    {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="inline-block py-2">{s.label}</a></li>)}
                  </ul>
                </motion.div>
                <span className="orb -right-[120px] -bottom-[150px] size-[420px]" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </header>
  );
}
