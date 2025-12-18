import { BsGlobe } from 'react-icons/bs';
import { ProfileContact } from '../atoms/ProfileContact';
import { ProfileImage } from '@/helpers/common/components/ProfileImage';
import { ProfileName } from '../atoms/ProfileName';
import { SectionSubtitle } from '../atoms/SectionSubtitle';
import { IProfiles } from 'src/stores/basic.interface';
import { socialIcons } from 'src/helpers/icons';
import { useTheme } from '@mui/material/styles';

function SocialIcons({ profiles }: { profiles: IProfiles[] }) {
  const theme = useTheme();

  return (
    <div className="flex gap-2 ml-2">
      {profiles.map((profile) => {
        const Icon = socialIcons.get(profile.network);
        return (
          Icon &&
          profile.url && (
            <a
              key={profile.network}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: theme.palette.text.primary }}
            >
              <Icon className="h-4 w-4" />
            </a>
          )
        );
      })}
    </div>
  );
}

export const BasicIntro = ({
  name,
  label,
  url,
  email,
  phone,
  city,
  image,
  profiles,
}: any) => {
  const theme = useTheme();

  return (
    <div
      className="flex justify-between items-start pb-4 pt-6"
      style={{ borderBottom: `1px solid ${theme.palette.divider}` }}
    >
      <div className="flex-1">
        <ProfileName name={name} />
        <SectionSubtitle label={label} />

        <div
          className="mt-3 flex flex-wrap items-center gap-x-4 text-xs"
          style={{ color: theme.palette.text.primary }}
        >
          {phone && <ProfileContact text={phone} />}
          {email && <ProfileContact text={email} />}
          {city && <ProfileContact text={city} />}

          {url && (
            <div className="flex items-center gap-1">
              <BsGlobe className="text-sm" />
              <a href={url} target="_blank" rel="noopener noreferrer">
                {url}
              </a>
            </div>
          )}

          {profiles && <SocialIcons profiles={profiles} />}
        </div>
      </div>

      {image && (
        <div className="ml-4 mt-1">
          <ProfileImage src={image} height="80px" width="80px" />
        </div>
      )}
    </div>
  );
};
