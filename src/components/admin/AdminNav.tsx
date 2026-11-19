'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box } from '@mui/material';

export const ADMIN_SECTIONS = [
  { href: '/admin/educators', label: 'توثيق المعلمين' },
  { href: '/admin/parents', label: 'أولياء الأمور' },
  { href: '/admin/requests', label: 'الطلبات' },
  { href: '/admin/messages', label: 'الرسائل' },
  { href: '/admin/stats', label: 'أرقام التجربة' },
  { href: '/admin/logs', label: 'سجل الإجراءات' },
] as const;

export default function AdminNav() {
  const pathname = usePathname();

  return (
    // Scrolls sideways on narrow screens instead of wrapping under the title.
    <Box component="nav" aria-label="أقسام لوحة التحكم" sx={{ display: 'flex', gap: 1, overflowX: 'auto' }}>
      {ADMIN_SECTIONS.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Box
            key={href}
            component={Link}
            href={href}
            aria-current={active ? 'page' : undefined}
            sx={{
              px: 1.5,
              py: 0.75,
              borderRadius: 999,
              whiteSpace: 'nowrap',
              textDecoration: 'none',
              fontWeight: active ? 700 : 600,
              // M3 navigation: the active section on the secondary container.
              color: active ? 'm3.onSecondaryContainer' : 'text.secondary',
              bgcolor: active ? 'm3.secondaryContainer' : 'transparent',
              '&:hover': { bgcolor: active ? 'm3.secondaryContainer' : 'action.hover' },
            }}
          >
            {label}
          </Box>
        );
      })}
    </Box>
  );
}
