import { Hero } from "@/components/home/hero";
import { Reel } from "@/components/home/reel";
import { AboutIntro } from "@/components/home/about-intro";
import { Brands } from "@/components/home/brands";
import { Work } from "@/components/home/work";
import { Services } from "@/components/home/services";
import { Experience } from "@/components/home/experience";
import { Testimonials } from "@/components/home/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Reel />
      <AboutIntro />
      <Brands />
      <Work />
      <Services />
      <Experience />
      <Testimonials />
    </>
  );
}
