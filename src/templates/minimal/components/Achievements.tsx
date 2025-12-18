import { SectionHeading } from '../atoms/SectionHeading';
import { HTMLRenderer } from '@/helpers/common/components/HTMLRenderer';

export const AchievementsSection = ({
  achievements,
}: {
  achievements: string;
}) => {
  if (!achievements) return null;

  return (
    <div>
      <SectionHeading title="Achievements" />
      <HTMLRenderer htmlString={achievements} />
    </div>
  );
};
