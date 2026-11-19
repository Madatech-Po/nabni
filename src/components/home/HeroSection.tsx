'use client';

import { Box, Container, Typography, Button, TextField, InputAdornment, Grid } from '@mui/material';
import SearchRounded from '@mui/icons-material/SearchRounded';
import AddCircleOutlineRounded from '@mui/icons-material/AddCircleOutlineRounded';
import SchoolRounded from '@mui/icons-material/SchoolRounded';
import Link from 'next/link';
import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

/** Where the hero search goes: the directory, searched by the trimmed text if there is any (NAB-130). */
export function educatorSearchHref(text: string): string {
  const q = text.trim();
  return q ? `/educators?${new URLSearchParams({ q }).toString()}` : '/educators';
}

export default function HeroSection() {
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
                نبني... خطوة طفلك الأولى نحو التعلم.
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4, fontSize: { md: '18px' }, lineHeight: { md: '28px' } }}>
                سواء كنت ولي أمر يبحث عن أفضل متخصص لطفله، أو متخصصًا تعليميًا يرغب في الوصول إلى المزيد من أولياء الأمور، فإن نبني تجمعكم في منصة واحدة سهلة وآمنة.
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
                  <Button component={Link} href="/requests/new" variant="tonal" size="large" startIcon={<AddCircleOutlineRounded />} sx={{ whiteSpace: 'nowrap' }}>
                    أنشئ طلبًا
                  </Button>
                  <Button component={Link} href="/register?role=educator" variant="outlined" size="large" startIcon={<SchoolRounded />} sx={{ whiteSpace: 'nowrap' }}>
                    انضم كمتخصص
                  </Button>
                </Box>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative', height: { xs: 280, md: 460 }, width: '100%', borderRadius: '28px', overflow: 'hidden', bgcolor: 'm3.primaryContainer' }}>
              <Image
                src="/images/hero_natural.jpg"
                alt="طفل يتعلم مع معلم"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
