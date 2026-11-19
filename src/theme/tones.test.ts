import { describe, expect, it } from 'vitest';
import { containerSx, toneAt } from './tones';

describe('M3 accent tones (NAB-144)', () => {
  it('pairs each container with its on-container colour', () => {
    expect(containerSx('primary')).toEqual({ bgcolor: 'm3.primaryContainer', color: 'm3.onPrimaryContainer' });
    expect(containerSx('secondary')).toEqual({ bgcolor: 'm3.secondaryContainer', color: 'm3.onSecondaryContainer' });
    expect(containerSx('tertiary')).toEqual({ bgcolor: 'm3.tertiaryContainer', color: 'm3.onTertiaryContainer' });
  });

  it('cycles through the tones', () => {
    expect([0, 1, 2, 3].map(toneAt)).toEqual(['primary', 'tertiary', 'secondary', 'primary']);
  });
});
