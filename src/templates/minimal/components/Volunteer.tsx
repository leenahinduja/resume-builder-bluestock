import { SectionHeading } from '../atoms/SectionHeading';
import { useTheme } from '@mui/material/styles';

export const VolunteerSection = ({ volunteer }: { volunteer: any[] }) => {
  const theme = useTheme();
  if (!volunteer?.length) return null;

  return (
    <div>
      <SectionHeading title="Volunteering" />

      {volunteer.map((item, index) => (
        <div key={index} className="mb-4">
          <div style={{ color: theme.palette.text.primary }} className="font-semibold">
            {item.organization}
          </div>

          <div style={{ color: theme.palette.text.secondary }} className="text-base font-medium">
            {item.position}
          </div>

          <div style={{ color: theme.palette.text.primary }} className="text-sm">
            {item.startDate} - {item.endDate}
          </div>

          <p style={{ color: theme.palette.text.primary }} className="mt-1 text-sm">
            {item.summary}
          </p>
        </div>
      ))}
    </div>
  );
};
