import { Blog } from "@/components/sections/blog";
import { CaseStudies } from "@/components/sections/case-studies";
import { Contact } from "@/components/sections/contact";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Plans } from "@/components/sections/plans";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyUs />
      <Services />
      <CaseStudies />
      <Plans />
      <Testimonials />
      <Faq />
      <Blog />
      <Cta />
      <Contact />
    </>
  );
}
