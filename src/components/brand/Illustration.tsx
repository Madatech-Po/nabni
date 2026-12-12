import Image from 'next/image';
import { Box, type SxProps, type Theme } from '@mui/material';

// The يَنبوع Gulf illustrations (NAB-169): flat vector scenes with Gulf characters, built by
// scripts/illustrations/build-gulf.mjs into public/illustrations. They carry their own colours and
// no background, so they sit on light and dark sections alike.
export const ILLUSTRATIONS = {
  hero: { src: '/illustrations/hero-gulf.svg', alt: 'معلمة بالعباءة والشيلة تعلّم طفلًا الحروف العربية', width: 640, height: 480 },
  educators: { src: '/illustrations/educators-gulf.svg', alt: 'معلم بالثوب والغترة ومختصة بالعباءة أمام سبورة', width: 640, height: 440 },
  family: { src: '/illustrations/family-gulf.svg', alt: 'عائلة خليجية تختار مختصًا لطفلها', width: 640, height: 420 },
  emptyEducators: { src: '/illustrations/empty-educators-gulf.svg', alt: 'مختصة ترحّب بك', width: 420, height: 300 },
  emptyRequests: { src: '/illustrations/empty-requests-gulf.svg', alt: 'طفل بجانب لوحة طلبات فارغة', width: 420, height: 300 },
} as const;

export type IllustrationName = keyof typeof ILLUSTRATIONS;

type IllustrationProps = {
  name: IllustrationName;
  /** Load it with the page (the hero, above the fold). */
  priority?: boolean;
  /** On a rounded primary-container panel, so the scene reads the same on light and dark sections. */
  framed?: boolean;
  sx?: SxProps<Theme>;
};

/** One Gulf illustration at its own aspect ratio, as wide as its container allows. */
export default function Illustration({ name, priority = false, framed = false, sx }: IllustrationProps) {
  const { src, alt, width, height } = ILLUSTRATIONS[name];
  const frame = framed ? { bgcolor: 'm3.primaryContainer', borderRadius: '28px', p: { xs: 2, md: 3 } } : {};
  return (
    <Box sx={[frame, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ position: 'relative', width: '100%', aspectRatio: `${width} / ${height}` }}>
        <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 900px) 100vw, 640px" style={{ objectFit: 'contain' }} />
      </Box>
    </Box>
  );
}
