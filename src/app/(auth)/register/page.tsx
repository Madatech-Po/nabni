import { Container, Typography, Paper, Box } from '@mui/material';
import { Suspense } from 'react';
import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import RegisterForm from './RegisterForm';

export default function RegisterPage() {
  return (
    <Container maxWidth="xs" sx={{ mt: 8, mb: 8 }}>
      <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
        <Box sx={{ mb: 2 }}>
          <Logo href="/" size="md" />
        </Box>
        <Typography variant="h5" component="h1" gutterBottom fontWeight="bold" color="primary">
          إنشاء حساب جديد
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          انضم إلينا كولي أمر أو كمعلم ومختص
        </Typography>
        
        {/* RegisterForm reads ?redirectTo via useSearchParams, which needs a Suspense boundary to prerender. */}
        <Suspense>
          <RegisterForm />
        </Suspense>
        
        <Box mt={3}>
          <Typography variant="body2">
            لديك حساب بالفعل؟{' '}
            <Link href="/login" style={{ color: 'var(--md-sys-color-primary)', fontWeight: 700, textDecoration: 'none' }}>
              تسجيل الدخول
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
