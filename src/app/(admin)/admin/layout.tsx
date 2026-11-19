import { Box, Container, Stack, Typography } from '@mui/material';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import AdminNav from '@/components/admin/AdminNav';
import AdminAccountActions from '@/components/admin/AdminAccountActions';
import ThemeModeToggle from '@/components/theme/ThemeModeToggle';
import Logo from '@/components/brand/Logo';
import { getHeaderNotifications } from '@/components/notifications/headerNotifications';

// The middleware only guarantees a signed-in user; the role check lives here so every /admin
// page is covered. The database enforces the same rule through is_admin() (NAB-37).
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login?redirectTo=/admin');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, is_active')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin' || !profile.is_active) redirect('/dashboard');

  const notifications = await getHeaderNotifications();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* A flat M3 top bar on surface-container, like the site header. */}
      <Box component="header" sx={{ bgcolor: 'm3.surfaceContainer', color: 'text.primary', borderBottom: 1, borderColor: 'divider', py: 2 }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 1.5, md: 4 }} alignItems={{ md: 'center' }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Logo href="/admin" size="sm" />
              <Typography variant="h6" fontWeight="bold" sx={{ whiteSpace: 'nowrap' }}>لوحة تحكم يَنبوع</Typography>
            </Stack>
            <AdminNav />
            <Box sx={{ flexGrow: 1 }} />
            <ThemeModeToggle sx={{ alignSelf: { xs: 'flex-start', md: 'center' } }} />
            <AdminAccountActions notifications={notifications} />
          </Stack>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {children}
      </Container>
    </Box>
  );
}
