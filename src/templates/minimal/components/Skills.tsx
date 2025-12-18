import { IItem } from '@/stores/index.interface';
import { SectionHeading } from '../atoms/SectionHeading';
import { useTheme } from '@mui/material/styles';

export const SkillsSection = ({ title, list }: { title: string; list: IItem[] }) => {
  const theme = useTheme();

  return (
    <div className="mt-2">
      <SectionHeading title={title} />

      <div className="flex flex-wrap gap-1 pt-1">
        {list.map((item, index) => (
          <span
            key={index}
            className="rounded px-2 py-[1px] text-[10.5px] font-medium"
            style={{
              backgroundColor: theme.palette.action.hover,
              color: theme.palette.text.primary,
            }}
          >
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
};
