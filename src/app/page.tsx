import { HeroSection } from '@/components/sections/Hero/HeroSection';
import { AboutSection } from '@/components/sections/About/AboutSection';
import { ProjectsSection } from '@/components/sections/Projects/ProjectsSection';
import { SkillsSection } from '@/components/sections/Skills/SkillsSection';
import { ExperienceSection } from '@/components/sections/Experience/ExperienceSection';
import { EducationSection } from '@/components/sections/Education/EducationSection';
import { AchievementsSection } from '@/components/sections/Achievements/AchievementsSection';
import { CertificatesSection } from '@/components/sections/Certificates/CertificatesSection';
import { ContactSection } from '@/components/sections/Contact/ContactSection';

export default function Home() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <AchievementsSection />
      <CertificatesSection />
      <ContactSection />
    </div>
  );
}
