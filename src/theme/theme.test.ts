import { describe, expect, it } from 'vitest';
import tokens from '../../docs/design-system/tokens.json';
import { createTheme, getContrastRatio } from '@mui/material/styles';
import { cssVarsTheme, mixHex, paletteFor, sharedThemeOptions } from './theme';
import { m3Dark, m3Light } from './tokens';

// The palettes the app renders: both schemes of the CSS-variables theme (NAB-166).
const rendered = {
  light: { palette: cssVarsTheme.colorSchemes.light.palette },
  dark: { palette: cssVarsTheme.colorSchemes.dark.palette },
};
// Plain themes with resolved colours, to call the style override functions in their non-CSS-variable branch.
const lightTheme = createTheme({ ...sharedThemeOptions, palette: paletteFor('light') });
const darkTheme = createTheme({ ...sharedThemeOptions, palette: paletteFor('dark') });

const camel = (name: string) => name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

describe('M3 colour roles (NAB-142)', () => {
  it.each(tokens.color.tokens.map((t) => [t.name, t.value] as const))('%s matches the design tokens', (name, value) => {
    const key = camel(name) as keyof typeof m3Light;
    expect(m3Light[key]).toBe(value.light);
    expect(m3Dark[key]).toBe(value.dark);
  });

  it('exposes every role on palette.m3 in both modes', () => {
    expect(rendered.light.palette.m3).toEqual(m3Light);
    expect(rendered.dark.palette.m3).toEqual(m3Dark);
  });

  it.each([
    ['light', rendered.light, m3Light],
    ['dark', rendered.dark, m3Dark],
  ] as const)('maps the %s scheme onto the MUI palette', (mode, t, m3) => {
    expect(t.palette.mode).toBe(mode);
    expect(t.palette.primary.main).toBe(m3.primary);
    expect(t.palette.primary.contrastText).toBe(m3.onPrimary);
    expect(t.palette.secondary.main).toBe(m3.secondary);
    expect(t.palette.secondary.contrastText).toBe(m3.onSecondary);
    expect(t.palette.tertiary.main).toBe(m3.tertiary);
    expect(t.palette.tertiary.contrastText).toBe(m3.onTertiary);
    expect(t.palette.error.main).toBe(m3.error);
    expect(t.palette.error.contrastText).toBe(m3.onError);
    expect(t.palette.background.default).toBe(m3.surface);
    expect(t.palette.text.primary).toBe(m3.onSurface);
    expect(t.palette.text.secondary).toBe(m3.onSurfaceVariant);
    expect(t.palette.divider).toBe(m3.outlineVariant);
  });

  it('mixes hex colours', () => {
    expect(mixHex('#000000', '#ffffff', 0.5)).toBe('#808080');
    expect(mixHex('#157a68', '#ffffff', 0)).toBe('#157a68');
  });

  // A hovered contained button is painted with `dark` (NAB-165): it must change and keep the text readable.
  it.each([
    ['light', rendered.light],
    ['dark', rendered.dark],
  ] as const)('the %s hover shades differ from main and keep 4.5:1 text contrast', (_mode, t) => {
    for (const key of ['primary', 'secondary', 'tertiary', 'error'] as const) {
      const { main, dark, contrastText } = t.palette[key];
      expect(dark, key).not.toBe(main);
      expect(getContrastRatio(dark, contrastText), key).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('puts paper on surface-container-lowest (light) and surface-container (dark)', () => {
    expect(rendered.light.palette.background.paper).toBe(m3Light.surfaceContainerLowest);
    expect(rendered.dark.palette.background.paper).toBe(m3Dark.surfaceContainer);
  });

  it('drops the old primary.50/100 tints (NAB-116)', () => {
    const primary = paletteFor('light').primary as Record<string, unknown>;
    expect(primary[50]).toBeUndefined();
    expect(primary[100]).toBeUndefined();
  });

  it('renders right to left', () => {
    expect(cssVarsTheme.direction).toBe('rtl');
  });
});

describe('M3 type scale and shapes (NAB-142)', () => {
  it('uses the README type scale', () => {
    const { typography } = lightTheme;
    expect(typography.fontFamily).toContain('var(--font-ui)');
    const scale = {
      h1: ['32px', '40px', 700],
      h2: ['28px', '36px', 700],
      h3: ['24px', '32px', 700],
      h4: ['22px', '28px', 700],
      h5: ['16px', '24px', 600],
      h6: ['14px', '20px', 600],
      body1: ['16px', '24px', 400],
      body2: ['14px', '20px', 400],
      caption: ['12px', '16px', 400],
      button: ['14px', '20px', 700],
      overline: ['12px', '16px', 600],
    } as const;
    for (const [variant, [fontSize, lineHeight, fontWeight]] of Object.entries(scale)) {
      expect(typography[variant as keyof typeof scale]).toMatchObject({ fontSize, lineHeight, fontWeight });
    }
    expect(typography.button.textTransform).toBe('none');
  });

  it('applies the M3 shape scale to components', () => {
    const c = lightTheme.components!;
    expect(lightTheme.shape.borderRadius).toBe(12);
    expect(c.MuiButton?.styleOverrides?.root).toMatchObject({
      borderRadius: 999,
      textTransform: 'none',
      fontWeight: 700,
      padding: '10px 24px',
      boxShadow: 'none',
    });
    expect(c.MuiChip?.styleOverrides?.root).toMatchObject({ borderRadius: 8 });
    expect(c.MuiOutlinedInput?.styleOverrides?.root).toMatchObject({ borderRadius: 8 });
    expect(c.MuiFab?.styleOverrides?.root).toMatchObject({ borderRadius: 16 });
    const card = c.MuiCard?.styleOverrides?.root as (p: { theme: typeof lightTheme }) => Record<string, unknown>;
    expect(card({ theme: lightTheme })).toMatchObject({ borderRadius: 12, boxShadow: 'none' });
    const dialog = c.MuiDialog?.styleOverrides?.paper as (p: { theme: typeof lightTheme }) => Record<string, unknown>;
    expect(dialog({ theme: lightTheme })).toMatchObject({ borderRadius: 28 });
    const appBar = c.MuiAppBar?.styleOverrides?.root as (p: { theme: typeof darkTheme }) => Record<string, unknown>;
    expect(appBar({ theme: darkTheme })).toMatchObject({ backgroundColor: m3Dark.surfaceContainer, boxShadow: 'none' });
  });
});

describe('CSS-variables theme (NAB-143)', () => {
  it('carries both colour schemes', () => {
    expect(cssVarsTheme.colorSchemes.light.palette.m3).toEqual(m3Light);
    expect(cssVarsTheme.colorSchemes.dark.palette.m3).toEqual(m3Dark);
    expect(cssVarsTheme.colorSchemes.dark.palette.primary.main).toBe(m3Dark.primary);
  });

  it('turns every M3 role into a CSS variable, so sx can read m3.* in either mode', () => {
    const vars = cssVarsTheme.vars.palette as unknown as { m3: Record<string, string>; tertiary: { main: string } };
    expect(vars.m3.primaryContainer).toMatch(/^var\(--mui-palette-m3-primaryContainer/);
    expect(vars.tertiary.main).toMatch(/^var\(--mui-palette-tertiary-main/);
  });
});

describe('M3 button styles (NAB-144)', () => {
  type StyleFn = (p: { theme: typeof lightTheme }) => Record<string, unknown>;
  const button = lightTheme.components!.MuiButton!;

  it('has a filled-tonal variant on the secondary container', () => {
    const tonal = button.variants!.find((v) => (v.props as { variant?: string }).variant === 'tonal')!;
    const style = (tonal.style as StyleFn)({ theme: lightTheme });
    expect(style).toMatchObject({ backgroundColor: m3Light.secondaryContainer, color: m3Light.onSecondaryContainer });
    expect((style['&:hover'] as { backgroundColor: string }).backgroundColor).toContain('color-mix');
  });

  it('draws outlined buttons in the outline role and keeps text buttons compact', () => {
    expect((button.styleOverrides!.outlined as StyleFn)({ theme: darkTheme as typeof lightTheme })).toEqual({ borderColor: m3Dark.outline });
    expect(button.styleOverrides!.text).toEqual({ padding: '10px 12px' });
  });
});
