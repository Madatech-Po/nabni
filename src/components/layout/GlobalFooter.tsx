import { Box, Container, Grid, Typography, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import Logo from '@/components/brand/Logo';

// Footer link columns: add a page by adding an entry.
export const FOOTER_COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: 'روابط سريعة',
    links: [
      { href: '/educators', label: 'تصفح المختصين' },
      { href: '/about', label: 'عن يَنبوع' },
      { href: '/faq', label: 'الأسئلة الشائعة' },
    ],
  },
  {
    title: 'تواصل',
    links: [
      { href: '/contact', label: 'تواصل معنا' },
      { href: '/privacy', label: 'سياسة الخصوصية' },
      { href: '/terms', label: 'الشروط والأحكام' },
    ],
  },
];

export default function GlobalFooter() {
  return (
    <Box component="footer" sx={{ bgcolor: 'm3.surfaceContainer', color: 'text.primary', pt: 6, pb: 4, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={4}>
            <Box sx={{ mb: 1 }}>
              <Logo href="/" size="sm" />
            </Box>
            <Typography variant="body2" color="text.secondary">
              معلمين ومختصين موثّقين لطفلك، قريبين منك في الخليج.
            </Typography>
          </Grid>
          {FOOTER_COLUMNS.map((column) => (
            <Grid item xs={12} sm={4} key={column.title}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                {column.title}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {column.links.map((link) => (
                  <MuiLink key={link.href} component={Link} href={link.href} color="text.secondary" underline="hover">
                    {link.label}
                  </MuiLink>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4, pt: 2, borderTop: 1, borderColor: 'divider' }}>
          © {new Date().getFullYear()} يَنبوع. جميع الحقوق محفوظة.
        </Typography>
      </Container>
    </Box>
  );
}
