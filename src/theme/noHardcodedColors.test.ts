// @vitest-environment node
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// NAB-144: screens take every colour from the theme's M3 roles, so light and dark both work.
// Raw colours belong in src/theme only.
const ROOTS = ['src/app', 'src/components'].map((dir) => path.resolve(__dirname, '../..', dir));
const FORBIDDEN: [string, RegExp][] = [
  ['hex colour', /['"`]#[0-9a-fA-F]{3,8}\b/],
  ['rgb()/rgba()', /\brgba?\(/],
  ['common.white', /common\.white/],
  ["'white'", /['"]white['"]/],
  ['grey palette', /['"]grey\.\d+['"]/],
  ['gradient', /gradient\(/],
  ['primary.50/100 tint', /['"]primary\.(50|100)['"]/],
];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [full] : [];
  });
}

describe('no hard-coded colours outside the theme (NAB-144)', () => {
  const files = ROOTS.flatMap(sourceFiles);

  it('finds the screens to check', () => {
    expect(files.length).toBeGreaterThan(50);
  });

  it.each(FORBIDDEN)('uses no %s', (_name, pattern) => {
    const offenders = files.filter((file) => pattern.test(readFileSync(file, 'utf8'))).map((f) => path.relative(process.cwd(), f));
    expect(offenders).toEqual([]);
  });
});
