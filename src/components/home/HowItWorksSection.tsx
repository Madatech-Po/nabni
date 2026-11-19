'use client';

import { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { Search, MessageSquare, Handshake } from 'lucide-react';
import Link from 'next/link';
import { containerSx, type Tone } from '@/theme/tones';

const STEPS = [
  {
    num: 1,
    title: 'ابحث أو أنشئ طلبًا',
    description: 'استعرض المتخصصين أو أنشئ طلباً يوضح احتياجات طفلك التعليمية.',
    icon: <Search size={36} />,
    tone: 'primary' as Tone,
  },
  {
    num: 2,
    title: 'استقبل العروض',
    description: 'سيقوم المتخصصون المناسبون بإرسال عروضهم مع نبذة عن خبراتهم وأسعارهم.',
    icon: <MessageSquare size={36} />,
    tone: 'tertiary' as Tone,
  },
  {
    num: 3,
    title: 'اختر وابدأ التعلم',
    description: 'اختر أفضل متخصص، وافتح بيانات التواصل لبدء رحلة التعلم.',
    icon: <Handshake size={36} />,
    tone: 'secondary' as Tone,
  }
];

// Reusable Fade-In Wrapper
function FadeInCard({ children, delay }: { children: React.ReactNode, delay: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        height: '100%',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`
      }}
    >
      {children}
    </Box>
  );
}

export default function HowItWorksSection() {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: 'm3.surfaceContainerLow', overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h2" color="text.primary" gutterBottom>
            كيف تعمل منصة نبني؟
          </Typography>
          <Typography variant="body1" color="text.secondary">
            ابدأ رحلة طفلك التعليمية في ثلاث خطوات بسيطة.
          </Typography>
        </Box>

        <Box sx={{ position: 'relative' }}>
          {/* The dashed line that joins the steps (desktop only). */}
          <Box
            sx={{
              display: { xs: 'none', md: 'block' },
              position: 'absolute',
              top: '92px',
              left: '15%',
              right: '15%',
              borderBottom: '2px dashed',
              borderColor: 'm3.outlineVariant',
              zIndex: 0,
            }}
          />

          <Grid container spacing={{ xs: 5, md: 4 }} sx={{ position: 'relative', zIndex: 1 }}>
            {STEPS.map((step, index) => (
              <Grid item xs={12} md={4} key={step.num}>
                <FadeInCard delay={index * 200}>
                  <Card sx={{ height: '100%', textAlign: 'center', position: 'relative', overflow: 'visible' }}>
                    <CardContent sx={{ p: 4, pt: 5 }}>
                      {/* Step number */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: -18,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          bgcolor: 'primary.main',
                          color: 'primary.contrastText',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                        }}
                      >
                        {step.num}
                      </Box>

                      <Box
                        sx={[
                          containerSx(step.tone),
                          {
                            width: 88,
                            height: 88,
                            borderRadius: '28px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 3,
                          },
                        ]}
                      >
                        {step.icon}
                      </Box>

                      <Typography variant="h3" color="text.primary" gutterBottom>
                        {step.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {step.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </FadeInCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Button component={Link} href="/register" variant="contained" size="large">
            ابدأ الآن
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
