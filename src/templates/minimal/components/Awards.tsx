import { SectionHeading } from '../atoms/SectionHeading';
import { useTheme } from '@mui/material/styles';

const formatDate = (date: string) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleString('en-US', { month: 'short', year: 'numeric' });
};

export const AwardSection = ({ awardsReceived }: { awardsReceived: any[] }) => {
  const theme = useTheme();
  if (!awardsReceived?.length) return null;

  return (
    <div>
      <SectionHeading title="Awards" />

      {awardsReceived.map((award, index) => (
        <div key={index} className="mb-3">
          <div style={{ color: theme.palette.text.primary }} className="font-medium">
            {award.title}
          </div>

          <div style={{ color: theme.palette.text.primary }} className="text-sm">
            {formatDate(award.date)}
          </div>

          {award.summary && (
            <div style={{ color: theme.palette.text.primary }} className="mt-1 text-sm">
              {award.summary}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
