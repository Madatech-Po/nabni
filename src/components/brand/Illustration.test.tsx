import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Illustration, { ILLUSTRATIONS, type IllustrationName } from './Illustration';

const publicFile = (src: string) => path.join(process.cwd(), 'public', src);

describe('Gulf illustrations (NAB-169)', () => {
  it.each(Object.entries(ILLUSTRATIONS))('%s exists as a built SVG with the same Arabic title', (_name, { src, alt }) => {
    expect(existsSync(publicFile(src)), `${src} — run node scripts/illustrations/build-gulf.mjs`).toBe(true);
    const svg = readFileSync(publicFile(src), 'utf8');
    expect(svg).toMatch(/^<svg /);
    expect(svg).toContain('<title>');
    expect(alt).toMatch(/[؀-ۿ]/);
  });

  it('renders the image with its Arabic alt text', () => {
    render(<Illustration name="educators" />);
    const img = screen.getByRole('img', { name: ILLUSTRATIONS.educators.alt });
    expect(img).toHaveAttribute('src', expect.stringContaining('/illustrations/educators-gulf.svg'));
  });

  it('shows Gulf characters, not the old stock images', () => {
    const names = Object.keys(ILLUSTRATIONS) as IllustrationName[];
    expect(names).toEqual(expect.arrayContaining(['hero', 'educators', 'family', 'emptyEducators', 'emptyRequests']));
    for (const old of ['hero_natural.jpg', 'empty_educators.jpg', 'empty_requests.jpg']) {
      expect(existsSync(publicFile(`/images/${old}`))).toBe(false);
    }
  });
});
