'use client';

import { Box, Container, Typography, Button, TextField, InputAdornment, Grid } from '@mui/material';
import SearchRounded from '@mui/icons-material/SearchRounded';
import AddCircleOutlineRounded from '@mui/icons-material/AddCircleOutlineRounded';
import AssignmentRounded from '@mui/icons-material/AssignmentRounded';
import SchoolRounded from '@mui/icons-material/SchoolRounded';
import Link from 'next/link';
import Illustration from '@/components/brand/Illustration';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import type { ViewerRole } from '@/services/viewer';

/** Where the hero search goes: the directory, searched by the trimmed text if there is any (NAB-130). */
export function educatorSearchHref(text: string): string {
  const q = text.trim();
  return q ? `/educators?${new URLSearchParams({ q }).toString()}` : '/educators';
}

/**
 * The hero's second button follows who is looking (NAB-170): families post a request, while
 * educators and admins can't, so they get the open requests instead. Joining as an educator
 * is for visitors only, like the header link (NAB-100).
 */
export default function HeroSection({ viewerRole = 'visitor' }: { viewerRole?: ViewerRole }) {
  const canPostRequest = viewerRole === 'visitor' || viewerRole === 'parent';
  const router = useRouter();
  const [search, setSearch] = useState('');

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(educatorSearchHref(search));
  }

  return (
    <Box sx={{ bgcolor: 'background.default', py: { xs: 6, md: 10 }, overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box>
              <Typography
                variant="h1"
                color="text.primary"
                gutterBottom
                sx={{ fontSize: { xs: '36px', md: '45px' }, lineHeight: { xs: '44px', md: '52px' } }}
              >
                يَنبوع… بداية رحلة طفلك مع التعلّم
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4, fontSize: { md: '18px' }, lineHeight: { md: '28px' } }}>
                نوصلك بمعلمين ومختصين موثّقين في التأسيس والنطق وصعوبات التعلّم. اكتب وش يحتاج طفلك، واستقبل العروض، واختر اللي يناسبكم.
              </Typography>

              <Box component="form" role="search" onSubmit={handleSearch}>
                <Box sx={{ mb: 3 }}>
                  <TextField
                    fullWidth
                    placeholder="ابحث عن متخصص، مادة، أو محافظة..."
                    variant="outlined"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    inputProps={{ 'aria-label': 'ابحث عن متخصص، مادة، أو محافظة', maxLength: 100 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start" sx={{ color: 'text.secondary' }}>
                          <SearchRounded />
                        </InputAdornment>
                      ),
                      // M3 search bar: full-round, on surface-container-high.
                      sx: { borderRadius: 999, bgcolor: 'm3.surfaceContainerHigh', '& fieldset': { borderColor: 'transparent' } },
                    }}
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, flexWrap: 'wrap', gap: 1.5 }}>
                  <Button type="submit" variant="contained" size="large" startIcon={<SearchRounded />} sx={{ whiteSpace: 'nowrap' }}>
                    ابحث عن متخصص
                  </Button>
                  {canPostRequest ? (
                    <Button component={Link} href="/requests/new" variant="tonal" size="large" startIcon={<AddCircleOutlineRounded />} sx={{ whiteSpace: 'nowrap' }}>
                      أنشئ طلبًا
                    </Button>
                  ) : (
                    <Button component={Link} href="/requests" variant="tonal" size="large" startIcon={<AssignmentRounded />} sx={{ whiteSpace: 'nowrap' }}>
                      تصفّح طلبات أولياء الأمور
                    </Button>
                  )}
                  {viewerRole === 'visitor' && (
                    <Button component={Link} href="/register?role=educator" variant="outlined" size="large" startIcon={<SchoolRounded />} sx={{ whiteSpace: 'nowrap' }}>
                      انضم كمتخصص
                    </Button>
                  )}
                </Box>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            {/* A Gulf scene (NAB-169) on the primary container, which follows light and dark mode. */}
            <Illustration name="hero" priority framed />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
