// Material Design 3 colour roles for يَنبوع (docs/design-system/tokens.json, v2).
// Components use these through the theme (palette.m3.*, primary, secondary, tertiary…), never as raw hex.

export type M3Scheme = {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  surface: string;
  onSurface: string;
  surfaceVariant: string;
  onSurfaceVariant: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  outline: string;
  outlineVariant: string;
  inverseSurface: string;
  inverseOnSurface: string;
  inversePrimary: string;
  scrim: string;
  shadow: string;
};

export const m3Light: M3Scheme = {
  primary: '#157a68',
  onPrimary: '#ffffff',
  primaryContainer: '#a8f0e6',
  onPrimaryContainer: '#002420',
  secondary: '#4a6762',
  onSecondary: '#ffffff',
  secondaryContainer: '#cde8e3',
  onSecondaryContainer: '#05201d',
  tertiary: '#7a5900',
  onTertiary: '#ffffff',
  tertiaryContainer: '#ffefc4',
  onTertiaryContainer: '#261900',
  error: '#ba1a1a',
  onError: '#ffffff',
  errorContainer: '#ffdad6',
  onErrorContainer: '#410002',
  surface: '#f5faf9',
  onSurface: '#171d1c',
  surfaceVariant: '#dbe5e2',
  onSurfaceVariant: '#3f4947',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#eff5f3',
  surfaceContainer: '#e9f0ee',
  surfaceContainerHigh: '#e3eae8',
  surfaceContainerHighest: '#dde4e2',
  outline: '#6f7977',
  outlineVariant: '#bec9c6',
  inverseSurface: '#2b3230',
  inverseOnSurface: '#eff5f3',
  inversePrimary: '#7dd3c8',
  scrim: '#000000',
  shadow: '#000000',
};

export const m3Dark: M3Scheme = {
  primary: '#7dd3c8',
  onPrimary: '#003731',
  primaryContainer: '#1a8f7a',
  onPrimaryContainer: '#ccfaf4',
  secondary: '#b2cbc7',
  onSecondary: '#1d3532',
  secondaryContainer: '#334b48',
  onSecondaryContainer: '#cde8e3',
  tertiary: '#f5c97d',
  onTertiary: '#402d00',
  tertiaryContainer: '#5a3f00',
  onTertiaryContainer: '#ffefc4',
  error: '#ffb4ab',
  onError: '#690005',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',
  surface: '#0f1a24',
  onSurface: '#dde4e2',
  surfaceVariant: '#3f4947',
  onSurfaceVariant: '#bec9c6',
  surfaceContainerLowest: '#0a1520',
  surfaceContainerLow: '#162130',
  surfaceContainer: '#1a2730',
  surfaceContainerHigh: '#243036',
  surfaceContainerHighest: '#2e3b40',
  outline: '#899390',
  outlineVariant: '#3f4947',
  inverseSurface: '#dde4e2',
  inverseOnSurface: '#2b3230',
  inversePrimary: '#1a8f7a',
  scrim: '#000000',
  shadow: '#000000',
};
