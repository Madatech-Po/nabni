'use client';

import { Box, IconButton, Tooltip, type IconButtonProps } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import DarkModeRounded from '@mui/icons-material/DarkModeRounded';
import LightModeRounded from '@mui/icons-material/LightModeRounded';

export const TO_DARK_LABEL = 'التبديل إلى الوضع الداكن';
export const TO_LIGHT_LABEL = 'التبديل إلى الوضع الفاتح';

// The colour-scheme script sets data-mui-color-scheme on <html> before the first paint, so CSS
// picks the right button even before React hydrates: no wrong label or icon while loading (NAB-166).
const DARK = '[data-mui-color-scheme="dark"] &';
const hiddenInDark = { [DARK]: { display: 'none' } };
const shownInDark = { display: 'none', [DARK]: { display: 'inline-flex' } };

/**
 * Switches between light and dark (NAB-143). The app starts on the device setting; a click stores
 * an explicit choice, which the theme provider remembers across visits. `sx` styles the wrapper,
 * so callers can hide the whole toggle at some breakpoints.
 */
export default function ThemeModeToggle({ color = 'inherit', sx }: Pick<IconButtonProps, 'color' | 'sx'>) {
  const { setMode } = useColorScheme();

  return (
    <Box component="span" sx={[{ display: 'inline-flex' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Tooltip title={TO_DARK_LABEL}>
        <IconButton aria-label={TO_DARK_LABEL} color={color} sx={hiddenInDark} onClick={() => setMode('dark')}>
          <DarkModeRounded />
        </IconButton>
      </Tooltip>
      <Tooltip title={TO_LIGHT_LABEL}>
        <IconButton aria-label={TO_LIGHT_LABEL} color={color} sx={shownInDark} onClick={() => setMode('light')}>
          <LightModeRounded />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
