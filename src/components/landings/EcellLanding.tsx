import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";
import { WhyJoin } from "@/components/sections/WhyJoin";
import { Stats } from "@/components/sections/Stats";
import { Events } from "@/components/sections/Events";
import { Team } from "@/components/sections/Team";
import { Partners } from "@/components/sections/Partners";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export function EcellLanding() {
  return (
    <main data-landing="ecell">
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <WhyJoin />
      <Stats />
      <Events />
      <Team />
      <Partners />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
