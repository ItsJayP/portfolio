import { PageTransition } from "@/components/motion/PageTransition";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/home/Intro";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Stack } from "@/components/home/Stack";
import { Experience } from "@/components/home/Experience";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      {/* One continuous page: About → Work → Experience → Toolkit → Contact. */}
      <Intro />
      <SelectedWork />
      <Experience />
      <Stack />
      <Contact />
    </PageTransition>
  );
}
