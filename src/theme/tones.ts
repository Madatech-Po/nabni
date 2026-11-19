// The three M3 accent containers, cycled for decorative tiles (icons, stats, steps) so they read in
// both light and dark mode (NAB-144).
export type Tone = 'primary' | 'secondary' | 'tertiary';

export const TONES: readonly Tone[] = ['primary', 'tertiary', 'secondary'];

const CONTAINER: Record<Tone, { bgcolor: string; color: string }> = {
  primary: { bgcolor: 'm3.primaryContainer', color: 'm3.onPrimaryContainer' },
  secondary: { bgcolor: 'm3.secondaryContainer', color: 'm3.onSecondaryContainer' },
  tertiary: { bgcolor: 'm3.tertiaryContainer', color: 'm3.onTertiaryContainer' },
};

/** sx for a tile on the tone's container role, e.g. sx={containerSx('tertiary')}. */
export function containerSx(tone: Tone): { bgcolor: string; color: string } {
  return CONTAINER[tone];
}

/** The tone for the n-th item of a list. */
export function toneAt(index: number): Tone {
  return TONES[index % TONES.length];
}
