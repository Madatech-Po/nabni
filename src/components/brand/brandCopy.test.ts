// @vitest-environment node
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// NAB-146: the product is يَنبوع. The old name stays only in infrastructure (worker name, test hosts).
const ROOTS = ['src/app', 'src/components'].map((dir) => path.resolve(__dirname, '../../..', dir));

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [full] : [];
  });
}

describe('brand name in the UI (NAB-146)', () => {
  it.each([
    ['نبني', /نبني/],
    ['Nabni', /Nabni/i],
  ])('no screen says %s', (_name, pattern) => {
    const offenders = ROOTS.flatMap(sourceFiles)
      .filter((file) => pattern.test(readFileSync(file, 'utf8')))
      .map((file) => path.relative(process.cwd(), file));
    expect(offenders).toEqual([]);
  });
});
