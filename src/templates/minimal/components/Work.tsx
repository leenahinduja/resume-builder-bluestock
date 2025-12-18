import { dateParser } from '@/helpers/utils';
import { HTMLRenderer } from '@/helpers/common/components/HTMLRenderer';
import { IWorkIntrf } from '@/stores/index.interface';
import { SectionHeading } from '../atoms/SectionHeading';
import { SectionList } from '../atoms/SectionList';
import { SectionSubtitle } from '../atoms/SectionSubtitle';
import { SectionTitle } from '../atoms/SectionTitle';
import { useTheme } from '@mui/material/styles';

export const WorkSection = ({ experience }: { experience: IWorkIntrf[] }) => {
  const theme = useTheme();

  return (
    <div className="mb-3">
      <SectionHeading title="Experience" />

      {experience.slice(0, 2).map((item, index) => (
        <div key={index} className="py-2">
          <SectionTitle label={item.name} />

          <div className="flex justify-between items-center">
            <div style={{ color: theme.palette.text.secondary }}>
              <SectionSubtitle label={item.position} />
            </div>

            <p style={{ color: theme.palette.text.primary }} className="text-xs">
              {dateParser(item.startDate)} -{' '}
              {item.isWorkingHere ? 'present' : dateParser(item.endDate)}
            </p>
          </div>

          <SectionList>
            <HTMLRenderer htmlString={item.summary} />
          </SectionList>
        </div>
      ))}
    </div>
  );
};
