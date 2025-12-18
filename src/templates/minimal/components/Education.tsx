import { SectionHeading } from '../atoms/SectionHeading';
import { useTheme } from '@mui/material/styles';

export const EducationSection = ({ education }: { education: any[] }) => {
  const theme = useTheme();
  if (!education?.length) return null;

  return (
    <div>
      <SectionHeading title="Education" />

      {education.map((item, index) => (
        <div key={index} className="mb-4">
          <div style={{ color: theme.palette.text.secondary }} className="font-medium">
            {item.studyType} {item.area ? `- ${item.area}` : ''}
          </div>

          <div style={{ color: theme.palette.text.primary }} className="text-sm">
            {item.institution}
          </div>

          <div style={{ color: theme.palette.text.primary }} className="text-xs">
            {item.startDate} - {item.endDate}
          </div>
        </div>
      ))}
    </div>
  );
};
