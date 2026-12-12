import {
  createTheme,
  experimental_extendTheme as extendTheme,
  type PaletteOptions,
  type Theme,
  type ThemeOptions,
} from '@mui/material/styles';
import { m3Dark, m3Light, type M3Scheme } from './tokens';

// يَنبوع — Material Design 3 theme (docs/design-system/README.md, v2).
// Every M3 colour role is on the palette under `palette.m3` (camelCase), so components write
// sx={{ bgcolor: 'm3.primaryContainer', color: 'm3.onPrimaryContainer' }} and look right in both modes.

declare module '@mui/material/styles' {
  interface Palette {
    m3: M3Scheme;
    tertiary: Palette['primary'];
  }
  interface PaletteOptions {
    m3?: M3Scheme;
    tertiary?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    tertiary: true;
  }
  interface ButtonPropsVariantOverrides {
    /** M3 filled tonal button: secondary-container background, for secondary actions. */
    tonal: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    tertiary: true;
  }
}
declare module '@mui/material/IconButton' {
  interface IconButtonPropsColorOverrides {
    tertiary: true;
  }
}
declare module '@mui/material/Fab' {
  interface FabPropsColorOverrides {
    tertiary: true;
  }
}

export type ColorMode = 'light' | 'dark';

export const schemes: Record<ColorMode, M3Scheme> = { light: m3Light, dark: m3Dark };

/** `base` with `amount` (0–1) of `over` mixed in, as #rrggbb; both inputs are #rrggbb. */
export function mixHex(base: string, over: string, amount: number): string {
  const channel = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  return `#${[0, 1, 2]
    .map((i) => Math.round(channel(base, i) * (1 - amount) + channel(over, i) * amount).toString(16).padStart(2, '0'))
    .join('')}`;
}

/** The MUI palette for one M3 scheme. */
export function paletteFor(mode: ColorMode): PaletteOptions {
  const m3 = schemes[mode];
  // M3 has no light/dark variants. MUI paints a hovered contained button with `dark`, so `dark` must
  // be a visible change that keeps the button text readable (NAB-165): in dark mode the M3 state layer
  // (main + 8% of its dark on-colour); in light mode the on-colours are white, which would wash the
  // text out, so the hover darkens by 12% instead. `light` is the container tint.
  const color = (main: string, contrastText: string, container: string) => ({
    main,
    contrastText,
    light: container,
    dark: mode === 'dark' ? mixHex(main, contrastText, 0.08) : mixHex(main, '#000000', 0.12),
  });
  return {
    mode,
    primary: color(m3.primary, m3.onPrimary, m3.primaryContainer),
    secondary: color(m3.secondary, m3.onSecondary, m3.secondaryContainer),
    tertiary: color(m3.tertiary, m3.onTertiary, m3.tertiaryContainer),
    error: color(m3.error, m3.onError, m3.errorContainer),
    background: {
      default: m3.surface,
      paper: mode === 'light' ? m3.surfaceContainerLowest : m3.surfaceContainer,
    },
    text: {
      primary: m3.onSurface,
      secondary: m3.onSurfaceVariant,
    },
    divider: m3.outlineVariant,
    m3: { ...m3 },
  };
}

/** An M3 state layer: `base` with `percent`% of `on` mixed in (hover 8%, pressed 12%). */
export function stateLayer(base: string, on: string, percent = 8): string {
  return `color-mix(in srgb, ${base} ${100 - percent}%, ${on})`;
}

/** The palette a style override should read: CSS variables under the CSS-vars provider, plain values otherwise. */
export function palette(theme: Theme): Theme['palette'] {
  return ((theme as Theme & { vars?: { palette: Theme['palette'] } }).vars ?? theme).palette;
}

const fontFamily = 'var(--font-ui), "Cairo", "Helvetica Neue", Arial, sans-serif';

export const sharedThemeOptions: Omit<ThemeOptions, 'palette'> = {
  direction: 'rtl',
  typography: {
    fontFamily,
    // M3 type scale (README §3.2 / §6)
    h1: { fontSize: '32px', lineHeight: '40px', fontWeight: 700 }, // Headline Large
    h2: { fontSize: '28px', lineHeight: '36px', fontWeight: 700 }, // Headline Medium
    h3: { fontSize: '24px', lineHeight: '32px', fontWeight: 700 }, // Headline Small
    h4: { fontSize: '22px', lineHeight: '28px', fontWeight: 700 }, // Title Large
    h5: { fontSize: '16px', lineHeight: '24px', fontWeight: 600 }, // Title Medium
    h6: { fontSize: '14px', lineHeight: '20px', fontWeight: 600 }, // Title Small
    body1: { fontSize: '16px', lineHeight: '24px', fontWeight: 400 }, // Body Large
    body2: { fontSize: '14px', lineHeight: '20px', fontWeight: 400 }, // Body Medium
    caption: { fontSize: '12px', lineHeight: '16px', fontWeight: 400 }, // Body Small
    button: { fontSize: '14px', lineHeight: '20px', fontWeight: 700, textTransform: 'none' }, // Label Large
    overline: { fontSize: '12px', lineHeight: '16px', fontWeight: 600 }, // Label Medium
  },
  shape: {
    borderRadius: 12, // M3 Medium
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999, // M3 Full
          textTransform: 'none',
          fontWeight: 700,
          padding: '10px 24px',
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        // M3 text buttons sit closer to their neighbours.
        text: { padding: '10px 12px' },
        // M3 outlined buttons draw their border in the outline role.
        outlined: ({ theme }) => ({ borderColor: palette(theme).m3.outline }),
        sizeSmall: { padding: '6px 16px' },
        sizeLarge: { padding: '12px 32px' },
      },
      variants: [
        {
          props: { variant: 'tonal' },
          style: ({ theme }) => {
            const { m3 } = palette(theme);
            return {
              backgroundColor: m3.secondaryContainer,
              color: m3.onSecondaryContainer,
              '&:hover': { backgroundColor: stateLayer(m3.secondaryContainer, m3.onSecondaryContainer) },
              '&:active': { backgroundColor: stateLayer(m3.secondaryContainer, m3.onSecondaryContainer, 12) },
              '&.Mui-disabled': { backgroundColor: stateLayer(m3.surface, m3.onSurface, 12), color: m3.onSurfaceVariant },
            };
          },
        },
      ],
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        // M3 tonal surfaces: an outlined card, no heavy drop shadow.
        root: ({ theme }) => ({
          borderRadius: 12, // M3 Medium
          boxShadow: 'none',
          border: `1px solid ${palette(theme).m3.outlineVariant}`,
          backgroundColor: palette(theme).background.paper,
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8 }, // M3 Small
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 8 }, // M3 Small
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRadius: 28, // M3 Extra Large
          backgroundColor: palette(theme).m3.surfaceContainerHigh,
        }),
      },
    },
    MuiFab: {
      styleOverrides: {
        root: { borderRadius: 16, boxShadow: 'none' }, // M3 Large
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'inherit' },
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: palette(theme).m3.surfaceContainer,
          color: palette(theme).m3.onSurface,
          boxShadow: 'none',
        }),
      },
    },
  },
};

export const lightTheme = createTheme({ ...sharedThemeOptions, palette: paletteFor('light') });
export const darkTheme = createTheme({ ...sharedThemeOptions, palette: paletteFor('dark') });

/**
 * The app theme (NAB-143): both schemes as CSS variables, so the server renders one stylesheet and
 * the colour scheme switches on <html data-mui-color-scheme> without a flash or a re-render.
 */
export const cssVarsTheme = extendTheme({
  ...sharedThemeOptions,
  colorSchemes: {
    light: { palette: paletteFor('light') },
    dark: { palette: paletteFor('dark') },
  },
} as Parameters<typeof extendTheme>[0]);

export default lightTheme;
