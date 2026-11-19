import { Box, Container, Grid, Typography, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import Logo from '@/components/brand/Logo';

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
              المنصة الأولى لربط أولياء الأمور بأفضل معلمي التأسيس في مصر.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              روابط سريعة
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} href="/educators" color="text.secondary" underline="hover">تصفح المعلمين</MuiLink>
              <MuiLink component={Link} href="/about" color="text.secondary" underline="hover">عن المنصة</MuiLink>
              <MuiLink component={Link} href="/faq" color="text.secondary" underline="hover">الأسئلة الشائعة</MuiLink>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              تواصل
            </Typography>
            {/* Privacy policy and terms links come back once those pages are written (NAB-89). */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} href="/contact" color="text.secondary" underline="hover">تواصل معنا</MuiLink>
            </Box>
          </Grid>
        </Grid>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4, pt: 2, borderTop: 1, borderColor: 'divider' }}>
          © {new Date().getFullYear()} Nabni. جميع الحقوق محفوظة.
        </Typography>
      </Container>
    </Box>
  );
}
