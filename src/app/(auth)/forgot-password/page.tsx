import { Container, Typography, Paper, Box, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import ForgotPasswordForm from './ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5" component="h1" gutterBottom fontWeight="bold" color="primary">
          نسيت كلمة المرور؟
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          اكتب بريدك الإلكتروني وسنرسل لك رابطاً لتعيين كلمة مرور جديدة
        </Typography>

        <ForgotPasswordForm />

        <Box mt={3}>
          <Typography variant="body2">
            تذكرت كلمة المرور؟{' '}
            <MuiLink component={Link} href="/login" underline="hover" fontWeight={700}>
              تسجيل الدخول
            </MuiLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
