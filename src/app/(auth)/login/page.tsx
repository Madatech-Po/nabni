import { Container, Typography, Paper, Box } from '@mui/material';
import { Suspense } from 'react';
import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import LoginForm from './LoginForm';

export default function LoginPage() {
  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
        <Box sx={{ mb: 2 }}>
          <Logo href="/" size="md" />
        </Box>
        <Typography variant="h5" component="h1" gutterBottom fontWeight="bold" color="primary">
          تسجيل الدخول
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          أهلاً بك مجدداً في منصة نبني
        </Typography>
        
        {/* LoginForm reads ?redirectTo via useSearchParams, which needs a Suspense boundary to prerender. */}
        <Suspense>
          <LoginForm />
        </Suspense>
        
        <Box mt={3}>
          <Typography variant="body2">
            ليس لديك حساب؟{' '}
            <Link href="/register" style={{ color: 'var(--md-sys-color-primary)', fontWeight: 700, textDecoration: 'none' }}>
              إنشاء حساب جديد
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
