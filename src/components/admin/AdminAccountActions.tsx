import Link from 'next/link';
import { Button, Stack } from '@mui/material';
import SignOutButton from '@/components/layout/SignOutButton';
import NotificationBell from '@/components/notifications/NotificationBell';
import type { HeaderNotifications } from '@/components/notifications/headerNotifications';


// The admin header's way out: back to the public site, or sign out (NAB-104), and the admin's
// notifications bell (NAB-107).
export default function AdminAccountActions({ notifications }: { notifications: HeaderNotifications }) {
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <NotificationBell {...notifications} viewAllHref="/admin/notifications" />
      <Button component={Link} href="/" variant="outlined" sx={{ whiteSpace: 'nowrap' }}>
        الموقع
      </Button>
      <SignOutButton variant="outlined" sx={{ whiteSpace: 'nowrap' }} />
    </Stack>
  );
}
