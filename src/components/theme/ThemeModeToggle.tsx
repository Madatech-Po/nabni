'use client';

import { useEffect, useState } from 'react';
import { IconButton, Tooltip, type IconButtonProps } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import DarkModeRounded from '@mui/icons-material/DarkModeRounded';
import LightModeRounded from '@mui/icons-material/LightModeRounded';

export const TO_DARK_LABEL = 'التبديل إلى الوضع الداكن';
export const TO_LIGHT_LABEL = 'التبديل إلى الوضع الفاتح';

type ColorSchemeApi = Pick<ReturnType<typeof useColorScheme>, 'mode' | 'systemMode' | 'setMode'>;
const NO_PROVIDER: ColorSchemeApi = { mode: undefined, systemMode: undefined, setMode: () => {} };

// useColorScheme throws outside the CSS-vars provider (e.g. a component rendered on its own);
// the toggle then shows its default state instead of breaking the header. The hook always runs,
// so the hook order stays the same.
function useColorSchemeOrDefault(): ColorSchemeApi {
  try {
    return useColorScheme();
  } catch {
    return NO_PROVIDER;
  }
}

/**
 * Switches between light and dark (NAB-143). The app starts on the device setting; a click stores
 * an explicit choice, which the theme provider remembers across visits.
 */
export default function ThemeModeToggle({ color = 'inherit', sx }: Pick<IconButtonProps, 'color' | 'sx'>) {
  const { mode, systemMode, setMode } = useColorSchemeOrDefault();
  // The stored mode is only known in the browser: render a neutral button until mounted.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const current = mode === 'system' ? systemMode : mode;
  const isDark = mounted && current === 'dark';
  const label = isDark ? TO_LIGHT_LABEL : TO_DARK_LABEL;

  return (
    <Tooltip title={label}>
      <IconButton aria-label={label} color={color} sx={sx} onClick={() => setMode(isDark ? 'light' : 'dark')}>
        {isDark ? <LightModeRounded /> : <DarkModeRounded />}
      </IconButton>
    </Tooltip>
  );
}
