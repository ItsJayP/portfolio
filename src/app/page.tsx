import { PageTransition } from "@/components/motion/PageTransition";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/home/Intro";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Stack } from "@/components/home/Stack";
import { Experience } from "@/components/home/Experience";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <Intro />
      <SelectedWork />
      <Stack />
      <Experience />
      <ContactCTA />
    </PageTransition>
  );
}
