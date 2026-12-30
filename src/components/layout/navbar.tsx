"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SecondaryButton } from "@/components/ui/buttons";
import { LogoMark } from "@/components/ui/icons";
import { mainNav, site } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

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

  const tone = (href: string) => (href === `/#${active}` ? "text-white" : "text-mist");
  const item = "text-label transition-colors duration-[400ms] hover:text-white";

  return (
    <header className="fixed inset-x-0 top-8 z-50 px-[15px] tab:top-0 tab:px-0">
      <nav aria-label="Main" className="relative mx-auto flex h-[67px] max-w-[1180px] items-center justify-between rounded-[33px] bg-[#fef9ff1a] pr-[6.5px] pl-[15.5px] tab:max-w-none tab:rounded-none tab:px-[15px] land:h-[58px]">
        <div className="absolute inset-0 -z-10 rounded-[33px] backdrop-blur-[10px] tab:rounded-none tab:bg-black/10" />

        <Link href="/#home" aria-label={`${site.name} home`} className="flex items-center gap-2.5 text-[23px] leading-none font-semibold tracking-[-0.6px] whitespace-nowrap land:text-[21px]">
          <LogoMark className="size-[28px]" />
          <span>{site.wordmark[0]} <span className="font-normal text-mist">{site.wordmark[1]}</span></span>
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

      <AnimatePresence>
        {menu && (
          <motion.div id="mobile-menu" className="absolute inset-x-0 top-full hidden overflow-auto bg-ink tab:block" initial={{ height: 0 }} animate={{ height: "90vh" }} exit={{ height: 0 }} transition={{ duration: 0.45, ease }}>
            <div className="flex flex-col items-start gap-5 px-[15px] py-10">
              {mainNav.map((l) => <Link key={l.href} href={l.href} onClick={() => setMenu(false)} className={`text-body ${tone(l.href)}`}>{l.label}</Link>)}
              <SecondaryButton href="/#contact" className="mt-3 hidden land:inline-flex" onClick={() => setMenu(false)}>Book a Call</SecondaryButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
