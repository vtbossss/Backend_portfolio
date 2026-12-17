import { AudienceStrip } from "@/components/home/audience-strip";
import { ContactSection } from "@/components/home/contact-section";
import { CurrentlyBuilding } from "@/components/home/currently-building";
import { EngineeringPreview } from "@/components/home/engineering-preview";
import { Hero } from "@/components/home/hero";
import { ProjectsPreview } from "@/components/home/projects-preview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceStrip />
      <CurrentlyBuilding />
      <EngineeringPreview />
      <ProjectsPreview />
      <ContactSection />
    </>
  );
}
