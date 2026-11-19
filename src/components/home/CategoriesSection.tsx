'use client';

import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { BookOpen, Languages, Calculator, Speech, Puzzle, Palette, BookText, Brain, Hand, Smile, GraduationCap } from 'lucide-react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import type { ServiceCategory } from '@/services/lookups';
import { containerSx, type Tone } from '@/theme/tones';

interface CategoryLook {
  description?: string;
  icon: ReactNode;
  tone: Tone;
}

// How each service looks on the home page, keyed by its slug in service_categories (NAB-129).
// A service added later without an entry here gets DEFAULT_LOOK.
const LOOK_BY_SLUG: Record<string, CategoryLook> = {
  'arabic-foundation': { description: 'أسس طفلك في القراءة والكتابة', icon: <BookOpen size={32} />, tone: 'primary' },
  'english-foundation': { description: 'مهارات اللغة الإنجليزية الأساسية', icon: <Languages size={32} />, tone: 'tertiary' },
  mathematics: { description: 'تبسيط المفاهيم الرياضية', icon: <Calculator size={32} />, tone: 'secondary' },
  'speech-therapy': { description: 'علاج تأخر النطق وصعوبات الكلام', icon: <Speech size={32} />, tone: 'primary' },
  'learning-difficulties': { description: 'متخصصون في التعامل مع صعوبات التعلم', icon: <Puzzle size={32} />, tone: 'tertiary' },
  montessori: { description: 'التعلم من خلال أنشطة المونتيسوري', icon: <Palette size={32} />, tone: 'secondary' },
  quran: { description: 'تحفيظ وتجويد القرآن الكريم للأطفال', icon: <BookText size={32} />, tone: 'primary' },
  'skills-development': { description: 'تطوير المهارات الذهنية والحركية', icon: <Brain size={32} />, tone: 'tertiary' },
  'occupational-therapy': { description: 'المهارات الحركية الدقيقة والاعتماد على النفس', icon: <Hand size={32} />, tone: 'secondary' },
  'behavior-modification': { description: 'تعديل السلوك وتنمية السلوك الإيجابي', icon: <Smile size={32} />, tone: 'primary' },
};

const DEFAULT_LOOK: CategoryLook = { icon: <GraduationCap size={32} />, tone: 'secondary' };

export function lookForSlug(slug: string): CategoryLook {
  return LOOK_BY_SLUG[slug] ?? DEFAULT_LOOK;
}

export default function CategoriesSection({ categories }: { categories: ServiceCategory[] }) {
  // No services loaded (or the lookup failed): hide the section rather than show dead links.
  if (categories.length === 0) return null;

  return (
    <Box sx={{ py: 10, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h2" color="text.primary" gutterBottom>
            اكتشف الخدمات التعليمية المناسبة لطفلك
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            اختر نوع الخدمة التعليمية التي يحتاجها طفلك واستعرض أفضل المتخصصين في كل مجال.
          </Typography>
        </Box>

        {/* Categories Grid */}
        <Grid container spacing={4}>
          {categories.map((category) => {
            const cat = lookForSlug(category.slug);
            return (
              <Grid item xs={12} sm={6} md={3} key={category.id}>
                <Link href={`/educators?subject=${category.id}`} style={{ textDecoration: 'none' }}>
                  <Card
                    sx={{
                      height: '100%',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s ease, border-color 0.2s ease',
                      '&:hover': {
                        bgcolor: 'm3.surfaceContainerLow',
                        borderColor: 'm3.outline',
                        '& .cat-icon': { transform: 'scale(1.05)' },
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <Box
                        className="cat-icon"
                        sx={[
                          containerSx(cat.tone),
                          {
                            width: 72,
                            height: 72,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 3,
                            transition: 'transform 0.2s ease',
                          },
                        ]}
                      >
                        {cat.icon}
                      </Box>

                      <Typography variant="h5" component="h3" color="text.primary" gutterBottom>
                        {category.name_ar}
                      </Typography>
                    
                      {cat.description && (
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
                          {cat.description}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
