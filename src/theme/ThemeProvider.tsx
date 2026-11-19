'use client';

import { Experimental_CssVarsProvider as CssVarsProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { cssVarsTheme } from './theme';
import { COLOR_MODE_STORAGE_KEY, DEFAULT_COLOR_MODE } from './colorMode';

// Light and dark follow the device by default; the header toggle stores the choice (NAB-143).
// InitColorSchemeScript in the root layout sets the scheme before the first paint.
export default function AppThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <CssVarsProvider theme={cssVarsTheme} defaultMode={DEFAULT_COLOR_MODE} modeStorageKey={COLOR_MODE_STORAGE_KEY}>
      <CssBaseline enableColorScheme />
      {children}
    </CssVarsProvider>
  );
}
