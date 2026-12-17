import { beforeEach, describe, expect, it, vi } from 'vitest';

let user: { id: string } | null = null;
let profile: { role: string } | null = null;
let failAuth = false;

vi.mock('@/utils/supabase/server', () => ({
  createClient: async () => ({
    auth: {
      getUser: async () => {
        if (failAuth) throw new Error('network');
        return { data: { user } };
      },
    },
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: profile }) }) }),
    }),
  }),
}));

import { getViewerRole } from './viewer';

beforeEach(() => {
  user = { id: 'u1' };
  profile = null;
  failAuth = false;
});

describe('getViewerRole (NAB-170)', () => {
  it('is a visitor when nobody is signed in', async () => {
    user = null;
    expect(await getViewerRole()).toBe('visitor');
  });

  it.each(['parent', 'educator', 'admin'])('returns the %s role', async (role) => {
    profile = { role };
    expect(await getViewerRole()).toBe(role);
  });

  it('falls back to visitor without a profile, with an unknown role, or on errors', async () => {
    expect(await getViewerRole()).toBe('visitor');
    profile = { role: 'other' };
    expect(await getViewerRole()).toBe('visitor');
    failAuth = true;
    expect(await getViewerRole()).toBe('visitor');
  });
});
