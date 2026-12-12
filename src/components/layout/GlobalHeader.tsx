'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppBar, Toolbar, Button, Box, Container, Drawer, IconButton, List, ListItemButton, ListItemText, Divider, Stack } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SignOutButton from './SignOutButton';
import NotificationBell from '@/components/notifications/NotificationBell';
import ThemeModeToggle from '@/components/theme/ThemeModeToggle';
import Logo from '@/components/brand/Logo';
import type { HeaderNotifications } from '@/components/notifications/headerNotifications';

// One list for the desktop bar and the phone menu (NAB-99). `visitorsOnly` links are hidden
// from signed-in users, who already have an account (NAB-100).
export const NAV_LINKS = [
  { href: '/', label: 'الرئيسية' },
  { href: '/educators', label: 'ابحث عن متخصص' },
  { href: '/requests', label: 'طلبات أولياء الأمور' },
  { href: '/register?role=educator', label: 'انضم كمتخصص', highlight: true, visitorsOnly: true },
  { href: '/about', label: 'عن يَنبوع' },
  { href: '/faq', label: 'الأسئلة الشائعة' },
] as const;

const NO_ITEMS: HeaderNotifications['items'] = [];

const capIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
);

function AccountActions({ signedIn, stacked = false }: { signedIn: boolean; stacked?: boolean }) {
  return (
    <Stack direction={stacked ? 'column' : 'row'} spacing={1}>
      {signedIn ? (
        <>
          <Button component={Link} href="/dashboard" variant="contained" color="primary" sx={{ whiteSpace: 'nowrap', px: { md: 2, lg: 3 } }}>
            لوحتي
          </Button>
          <SignOutButton />
        </>
      ) : (
        <>
          <Button component={Link} href="/login" variant="outlined" color="primary" sx={{ whiteSpace: 'nowrap', px: { md: 2, lg: 3 } }}>
            تسجيل الدخول
          </Button>
          <Button component={Link} href="/register" variant="contained" color="primary" sx={{ whiteSpace: 'nowrap', px: { md: 2, lg: 3 } }}>
            إنشاء حساب
          </Button>
        </>
      )}
    </Stack>
  );
}

// Between 900 and 1199px the nav links sit tighter and a little smaller, and the highlighted
// "join as educator" link (also in the hero and the phone menu) waits for 1200px, so the bar fits
// without scrolling sideways (NAB-166).
const DENSE_NAV = { px: { md: 1, lg: 1.5 }, fontSize: { md: '13px', lg: '14px' } } as const;

/**
 * `signedIn` swaps the login/register buttons for the dashboard link and sign-out (NAB-93).
 * `notifications` feeds the bell, shown to signed-in users only, on phones too (NAB-107).
 */
export default function GlobalHeader({ signedIn = false, notifications }: { signedIn?: boolean; notifications?: HeaderNotifications }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = NAV_LINKS.filter((link) => !('visitorsOnly' in link && link.visitorsOnly && signedIn));

  return (
    <AppBar position="sticky" sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 1 }}>
          <Logo href="/" size="sm" sx={{ mr: 2 }} />

          {/* Desktop navigation */}
          <Box component="nav" aria-label="القائمة الرئيسية" sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: { md: 0, lg: 1 } }}>
            {links.map((link) =>
              'highlight' in link && link.highlight ? (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  startIcon={capIcon}
                  sx={{ ...DENSE_NAV, display: { md: 'none', lg: 'inline-flex' }, color: 'm3.onPrimaryContainer', bgcolor: 'm3.primaryContainer', whiteSpace: 'nowrap', '&:hover': { bgcolor: 'm3.primaryContainer', filter: 'brightness(0.96)' } }}
                >
                  {link.label}
                </Button>
              ) : (
                <Button key={link.href} component={Link} href={link.href} sx={{ ...DENSE_NAV, color: 'text.primary', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {link.label}
                </Button>
              ),
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Light/dark (NAB-143): in the bar from 900px, inside the menu on smaller screens. */}
            <ThemeModeToggle sx={{ display: { xs: 'none', md: 'inline-flex' } }} />
            {signedIn && (
              <NotificationBell
                unreadCount={notifications?.unreadCount ?? 0}
                items={notifications?.items ?? NO_ITEMS}
                viewAllHref="/notifications"
              />
            )}
            {/* On phones the account buttons move into the menu to leave room for the logo. */}
            <Box sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <AccountActions signedIn={signedIn} />
            </Box>
            <IconButton
              aria-label="القائمة"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Phone menu (NAB-99) */}
      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box component="nav" aria-label="قائمة الموقع" sx={{ width: 260, p: 2 }}>
          <List>
            {links.map((link) => (
              <ListItemButton key={link.href} component={Link} href={link.href} onClick={() => setMenuOpen(false)}>
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{ fontWeight: 'highlight' in link && link.highlight ? 'bold' : 500, color: 'highlight' in link && link.highlight ? 'primary' : 'text.primary' }}
                />
              </ListItemButton>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
            <ThemeModeToggle />
          </Box>
          <Box onClick={() => setMenuOpen(false)}>
            <AccountActions signedIn={signedIn} stacked />
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
}
