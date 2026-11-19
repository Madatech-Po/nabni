import Link from 'next/link';
import { Box, type SxProps, type Theme } from '@mui/material';

export const BRAND_NAME = 'يَنبوع';

// Standard wordmark heights (docs/design-system README §8). Never below 32px.
export const LOGO_SIZES = { xl: 64, lg: 48, md: 42, sm: 32 } as const;
export type LogoSize = keyof typeof LOGO_SIZES;

type LogoProps = {
  size?: LogoSize | number;
  /** On a primary-container background the word switches to on-primary-container. */
  onPrimaryContainer?: boolean;
  /** Renders the wordmark as a link (e.g. "/" in the header), named "يَنبوع" for screen readers. */
  href?: string;
  sx?: SxProps<Theme>;
};

/**
 * The يَنبوع wordmark (NAB-145): the name in Playpen Sans Arabic 800 with a small gold water drop
 * (M3 tertiary) under the ن.
 */
export default function Logo({ size = 'lg', onPrimaryContainer = false, href, sx }: LogoProps) {
  const px = Math.max(LOGO_SIZES.sm, typeof size === 'number' ? size : LOGO_SIZES[size]);
  const drop = Math.round(px * 0.18);

  const mark = (
    <Box
      component="span"
      data-testid="brand-logo"
      sx={[
        {
          position: 'relative',
          display: 'inline-block',
          fontFamily: 'var(--font-logo), "Playpen Sans Arabic", cursive',
          fontWeight: 800,
          fontSize: `${px}px`,
          lineHeight: 1.1,
          color: onPrimaryContainer ? 'm3.onPrimaryContainer' : 'm3.onSurface',
          whiteSpace: 'nowrap',
          // Room below the letters for the drop.
          pb: `${Math.round(drop * 0.9)}px`,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {BRAND_NAME}
      {/* The water drop: a rotated rounded square reads as a drop pointing up. */}
      <Box
        component="span"
        aria-hidden="true"
        data-testid="brand-logo-drop"
        sx={{
          position: 'absolute',
          bottom: 0,
          // Under the ن, the second letter from the right. Written as `left` because the RTL
          // stylis plugin mirrors it to `right`.
          left: '26%',
          width: `${drop}px`,
          height: `${drop}px`,
          bgcolor: 'm3.tertiary',
          borderRadius: '0 50% 50% 50%',
          transform: 'rotate(45deg)',
        }}
      />
    </Box>
  );

  if (!href) return mark;
  return (
    <Box component={Link} href={href} aria-label={BRAND_NAME} sx={{ display: 'inline-flex', textDecoration: 'none', color: 'inherit' }}>
      {mark}
    </Box>
  );
}
