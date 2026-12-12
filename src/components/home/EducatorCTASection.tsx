'use client';

import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { GraduationCap, MailOpen, BadgeCheck, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { containerSx, type Tone } from '@/theme/tones';
import Illustration from '@/components/brand/Illustration';

const FEATURES = [
  {
    id: 1,
    title: 'ملف مهني يعرّف بخبرتك',
    icon: <GraduationCap size={32} />,
    tone: 'primary' as Tone,
  },
  {
    id: 2,
    title: 'طلبات جديدة من الأسر',
    icon: <MailOpen size={32} />,
    tone: 'tertiary' as Tone,
  },
  {
    id: 3,
    title: 'توثيق يطمّن الأهالي',
    icon: <BadgeCheck size={32} />,
    tone: 'secondary' as Tone,
  },
  {
    id: 4,
    title: 'التسجيل مجاني',
    icon: <CheckCircle2 size={32} />,
    tone: 'primary' as Tone,
  }
];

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
      { threshold: 0.1 }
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
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`
      }}
    >
      {children}
    </Box>
  );
}

export default function EducatorCTASection() {
  // A primary-container band: the one place on the home page that speaks to educators.
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: 'm3.primaryContainer', color: 'm3.onPrimaryContainer' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" gutterBottom>
            أنت معلم أو مختص؟
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 800, mx: 'auto' }}>
            انضم إلى يَنبوع وأنشئ ملفك مجانًا، وخلّ الأسر اللي تدوّر على خبرتك توصل لك بسهولة.
          </Typography>
        </Box>

        {/* Gulf educators (NAB-169): a teacher in thobe, ghutra and agal and a specialist in abaya. */}
        <Illustration name="educators" sx={{ maxWidth: 560, mx: 'auto', mb: 6 }} />

        <Grid container spacing={3} sx={{ mb: 6 }}>
          {FEATURES.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={feature.id}>
              <FadeInCard delay={index * 150}>
                <Card sx={{ height: '100%', bgcolor: 'm3.surfaceContainerLowest', borderColor: 'transparent' }}>
                  <CardContent sx={{ p: 3, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Box
                      sx={[
                        containerSx(feature.tone),
                        { width: 64, height: 64, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 },
                      ]}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" component="h3" color="text.primary">
                      {feature.title}
                    </Typography>
                  </CardContent>
                </Card>
              </FadeInCard>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Button component={Link} href="/register?role=educator" variant="contained" size="large">
            سجّل كمختص
          </Button>
          <Button
            component={Link}
            href="/about"
            variant="outlined"
            size="large"
            sx={{ color: 'm3.onPrimaryContainer', borderColor: 'm3.onPrimaryContainer', '&:hover': { borderColor: 'm3.onPrimaryContainer' } }}
          >
            تعرّف على يَنبوع
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
