import { createClient } from '@/utils/supabase/server';

export type ViewerRole = 'visitor' | 'parent' | 'educator' | 'admin';

/**
 * Who is looking at a public page, so it can offer the right next step (NAB-170).
 * Anything unexpected (no profile, an unknown role, a failed lookup) counts as a visitor:
 * the pages that act on a role check it again themselves.
 */
export async function getViewerRole(): Promise<ViewerRole> {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return 'visitor';

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
    const role = profile?.role;
    return role === 'parent' || role === 'educator' || role === 'admin' ? role : 'visitor';
  } catch {
    return 'visitor';
  }
}
