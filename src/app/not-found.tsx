import { PageHero } from "@/components/sections/page-hero";
import { PrimaryButton } from "@/components/ui/buttons";

export default function NotFound() {
  return (
    <div className="min-h-[80vh]">
      <PageHero text="This page has moved or never existed.">Page <span className="accent">not found</span></PageHero>
      <div className="flex justify-center pt-10"><PrimaryButton href="/">Back to home</PrimaryButton></div>
    </div>
  );
}
