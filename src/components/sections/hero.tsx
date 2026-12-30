import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";

export function Hero() {
  return (
    <section id="home" className="bg-[url(/images/hero-glow.webp)] bg-[length:100%_100%] bg-no-repeat pt-[181px] pb-[260px] tab:pb-[200px] land:pb-[150px] tab:pt-40 land:pt-[140px] mob:pt-[120px]">
      <div className="shell">
        <div className="mx-auto flex max-w-[788px] flex-col items-center text-center">
          <div data-reveal className="flex flex-col items-center gap-3">
            <h1 className="text-h1">Digital Marketing that <span className="accent">Drives Real</span> Growth</h1>
          </div>
          <p data-reveal className="text-md mt-3 max-w-[469px] leading-[1.1] font-medium text-snow">SEO, paid ads, social media &amp; web campaigns for growing brands.</p>
          <div data-reveal className="mt-[35px] flex flex-wrap items-center justify-center gap-[18px] land:mt-[30px]">
            <PrimaryButton href="/#contact">Get My Growth Plan</PrimaryButton>
            <SecondaryButton href="/#contact">Book a Call</SecondaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
