import { BasicIntro } from './components/BasicIntro';
import { EducationSection } from './components/Education';
import { VolunteerSection } from './components/Volunteer';
import { Objective } from './components/Objective';
import { SkillsSection } from './components/Skills';
import { SummarySection } from './components/Summary';
import { WorkSection } from './components/Work';
import { AwardSection } from './components/Awards';
import { AchievementsSection } from './components/Achievements';
import { useContext } from 'react';
import { StateContext } from '@/modules/builder/resume/ResumeLayout';
import { SectionValidator } from '@/helpers/common/components/ValidSectionRenderer';
import { useThemes } from '@/stores/themes';

export default function MinimalTemplate() {
  const resumeData = useContext(StateContext);

  const selectedTheme = useThemes((state) => state.selectedTheme);

  return (
    <div
      className="minimal-resume p-5"
      style={{
        backgroundColor: selectedTheme.backgroundColor,
        color: selectedTheme.fontColor,
      }}
    >
      <div
        className="mb-5"
        style={{ borderBottom: `1px solid ${selectedTheme.highlighterColor}` }}
      >
        <BasicIntro
          name={resumeData.basics.name}
          label={resumeData.basics.label}
          url={resumeData.basics.url}
          email={resumeData.basics.email}
          city={resumeData.basics.location.city}
          phone={resumeData.basics.phone}
          image={resumeData.basics.image}
          profiles={resumeData.basics.profiles}
        />
      </div>

      <div className="flex">
        {/* LEFT COLUMN */}
        <div className="w-[30%] pr-4 space-y-4">
          <SectionValidator value={resumeData.basics.objective}>
            <Objective objective={resumeData.basics.objective} />
          </SectionValidator>

          <SectionValidator value={resumeData.skills.languages}>
            <SkillsSection title="Languages" list={resumeData.skills.languages} />
          </SectionValidator>

          <SectionValidator value={resumeData.skills.technologies}>
            <SkillsSection
              title="Technologies"
              list={resumeData.skills.technologies}
            />
          </SectionValidator>

          <SectionValidator
            value={[
              ...resumeData.skills.frameworks,
              ...resumeData.skills.libraries,
            ]}
          >
            <SkillsSection
              title="Frameworks & Libraries"
              list={[
                ...resumeData.skills.frameworks,
                ...resumeData.skills.libraries,
              ]}
            />
          </SectionValidator>

          <SectionValidator value={resumeData.skills.tools}>
            <SkillsSection title="Tools" list={resumeData.skills.tools} />
          </SectionValidator>

          <SectionValidator value={resumeData.education}>
            <EducationSection education={resumeData.education} />
          </SectionValidator>

          <SectionValidator value={resumeData.volunteer}>
            <VolunteerSection volunteer={resumeData.volunteer} />
          </SectionValidator>
        </div>

        {/* DIVIDER */}
        <div
          className="w-px ml-6 mr-4"
          style={{ backgroundColor: selectedTheme.highlighterColor }}
        />

        {/* RIGHT COLUMN */}
        <div className="w-[70%] pl-4 space-y-5">
          <SectionValidator value={resumeData.basics.summary}>
            <SummarySection summary={resumeData.basics.summary} />
          </SectionValidator>

          <SectionValidator value={resumeData.work}>
            <WorkSection experience={resumeData.work} />
          </SectionValidator>

          <SectionValidator value={resumeData.activities?.achievements}>
            <AchievementsSection
              achievements={resumeData.activities.achievements}
            />
          </SectionValidator>

          <SectionValidator value={resumeData.awards}>
            <AwardSection awardsReceived={resumeData.awards} />
          </SectionValidator>
        </div>
      </div>
    </div>
  );
}
