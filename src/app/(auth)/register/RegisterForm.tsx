'use client';

import { useState } from 'react';
import { Box, Button, TextField, Alert, FormControl, InputLabel, Select, MenuItem, SelectChangeEvent, Typography, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { ltrInput } from '@/utils/ltrInput';
import { useRouter, useSearchParams } from 'next/navigation';
import { authErrorMessage, thrownAuthErrorMessage } from '@/utils/authErrors';
import { safeNextPath } from '@/utils/safeRedirect';
import {
  MIN_PASSWORD,
  validateRegisterForm,
  type RegisterFormErrors,
  type RegisterFormValues,
} from './registerFormValues';

export default function RegisterForm() {
  const [values, setValues] = useState<RegisterFormValues>({ firstName: '', lastName: '', email: '', password: '' });
  const [role, setRole] = useState('parent');
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [confirmEmailSent, setConfirmEmailSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  // Only follow internal paths: ?redirectTo=//evil.com must not send the user off the site.
  const redirectTo = safeNextPath(searchParams.get('redirectTo'), '/dashboard');

  const setField = (field: keyof RegisterFormValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((current) => ({ ...current, [field]: e.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const found = validateRegisterForm(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    // A request that fails outright (offline, blocked) throws: show why and free the button (NAB-136).
    let signedIn = false;
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: values.email.trim(),
        password: values.password,
        options: {
          // The confirmation link lands on /auth/confirm, which verifies it and starts the session.
          emailRedirectTo: `${window.location.origin}/auth/confirm`,
          data: {
            full_name: `${values.firstName.trim()} ${values.lastName.trim()}`.trim(),
            role: role,
          },
        },
      });

      if (signUpError) {
        setError(authErrorMessage(signUpError));
      } else if (!data.session) {
        // Email confirmation is on: there is no session until the link is clicked.
        setConfirmEmailSent(true);
      } else {
        signedIn = true;
        router.push(redirectTo);
        router.refresh();
      }
    } catch (thrown) {
      setError(thrownAuthErrorMessage(thrown));
    } finally {
      // Stay busy while a signed-in user is being sent on, as before.
      if (!signedIn) setLoading(false);
    }
  };

  if (confirmEmailSent) {
    return (
      <Alert severity="success">
        تم إنشاء حسابك. أرسلنا رسالة تأكيد إلى {values.email.trim()} — افتح الرسالة واضغط على الرابط لتفعيل حسابك
        والدخول مباشرة.
      </Alert>
    );
  }

  return (
    <Box component="form" noValidate onSubmit={handleRegister} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {error && <Alert severity="error">{error}</Alert>}
      <Box sx={{ display: 'flex', gap: 2 }}>
        <TextField
          label="الاسم الأول"
          variant="outlined"
          fullWidth
          required
          value={values.firstName}
          onChange={setField('firstName')}
          error={Boolean(errors.firstName)}
          helperText={errors.firstName}
          disabled={loading}
        />
        <TextField
          label="الاسم الأخير"
          variant="outlined"
          fullWidth
          required
          value={values.lastName}
          onChange={setField('lastName')}
          error={Boolean(errors.lastName)}
          helperText={errors.lastName}
          disabled={loading}
        />
      </Box>
      <TextField
        label="البريد الإلكتروني"
        variant="outlined"
        type="email"
        autoComplete="email"
        fullWidth
        required
        value={values.email}
        onChange={setField('email')}
        error={Boolean(errors.email)}
        helperText={errors.email}
        inputProps={ltrInput}
        disabled={loading}
      />
      <TextField
        label="كلمة المرور"
        variant="outlined"
        type="password"
        autoComplete="new-password"
        fullWidth
        required
        value={values.password}
        onChange={setField('password')}
        error={Boolean(errors.password)}
        helperText={errors.password ?? `${MIN_PASSWORD} أحرف على الأقل، بحروف إنجليزية أو أرقام`}
        inputProps={ltrInput}
        disabled={loading}
      />
      <FormControl fullWidth>
        <InputLabel id="role-label">نوع الحساب</InputLabel>
        <Select
          labelId="role-label"
          label="نوع الحساب"
          value={role}
          onChange={(e: SelectChangeEvent) => setRole(e.target.value)}
          disabled={loading}
        >
          <MenuItem value="parent">ولي أمر</MenuItem>
          <MenuItem value="educator">معلم</MenuItem>
        </Select>
      </FormControl>
      <Button variant="contained" size="large" type="submit" fullWidth sx={{ mt: 2 }} disabled={loading}>
        {loading ? 'جاري التسجيل...' : 'إنشاء حساب'}
      </Button>
      {/* Sign-up consent (NAB-159): creating an account means accepting the terms and the privacy policy. */}
      <Typography variant="body2" color="text.secondary" align="center">
        بإنشاء حسابك فإنك توافق على{' '}
        <MuiLink component={Link} href="/terms" underline="hover">
          الشروط والأحكام
        </MuiLink>{' '}
        و
        <MuiLink component={Link} href="/privacy" underline="hover">
          سياسة الخصوصية
        </MuiLink>
      </Typography>
    </Box>
  );
}
