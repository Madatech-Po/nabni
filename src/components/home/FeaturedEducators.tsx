'use client';

import { useState, useCallback, useEffect } from 'react';
import { Box, Container, Typography, Card, CardContent, Avatar, Button, IconButton, Chip, Stack } from '@mui/material';
import { MapPin, Briefcase, ChevronRight, ChevronLeft, BadgeCheck } from 'lucide-react';
import Link from 'next/link';
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import type { EducatorDirectoryItem } from '@/services/tutors';
import { getInitial } from '@/utils/initials';

type EmblaApi = NonNullable<UseEmblaCarouselType[1]>;

// The carousel arrows: M3 filled-tonal icon buttons, hidden on phones (swipe instead).
const arrowSx = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  bgcolor: 'm3.secondaryContainer',
  color: 'm3.onSecondaryContainer',
  display: { xs: 'none', md: 'flex' },
  '&:hover': { bgcolor: 'm3.secondaryContainer', filter: 'brightness(0.95)' },
} as const;

/** Fewer real educators than this and the carousel would look empty, so the section shows an invite. */
export const MIN_FEATURED_EDUCATORS = 3;

// Real verified educators from the public directory (NAB-123); the home page fetches them on the
// server. There are no ratings yet, so the cards show no stars or review counts.
export default function FeaturedEducators({ educators }: { educators: EducatorDirectoryItem[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: 'rtl', align: 'start' },
    [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onInit = useCallback((api: EmblaApi) => {
    setScrollSnaps(api.scrollSnapList());
  }, []);

  const onSelect = useCallback((api: EmblaApi) => {
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onInit, onSelect]);

  if (educators.length < MIN_FEATURED_EDUCATORS) {
    return (
      <Box component="section" aria-label="انضم كمتخصص" sx={{ py: 8, bgcolor: 'background.default', textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h2" color="text.primary" gutterBottom>
            انضم كمتخصص
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            يَنبوع في بدايته، ونرحّب بأول المعلمين والمختصين. سجّل وأنشئ ملفك، وخلّ الأهالي يوصلون لك.
          </Typography>
          <Button component={Link} href="/register?role=educator" variant="contained" size="large">
            سجّل كمتخصص
          </Button>
        </Container>
      </Box>
    );
  }

  return (
    <Box component="section" aria-label="متخصصون موثّقون" sx={{ py: { xs: 8, md: 10 }, bgcolor: 'background.default', overflow: 'hidden' }}>
      <Container maxWidth="lg">

        {/* Section Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h2" color="text.primary" gutterBottom>
              متخصصون موثّقون على يَنبوع
            </Typography>
            <Typography variant="body1" color="text.secondary">
              تعرّف على بعض المختصين اللي راجع فريق يَنبوع بياناتهم.
            </Typography>
          </Box>
          <Button component={Link} href="/educators" variant="outlined" size="large">
            عرض جميع المتخصصين
          </Button>
        </Box>

        {/* Carousel Container */}
        <Box sx={{ position: 'relative' }}>

          <Box className="embla" ref={emblaRef} sx={{ overflow: 'hidden' }}>
            <Box className="embla__container" sx={{ display: 'flex', touchAction: 'pan-y', ml: -3 /* counter offset for RTL gap */ }}>
              {educators.map((educator) => {
                const fullName = educator.full_name || 'متخصص يَنبوع';
                return (
                  <Box
                    key={educator.id}
                    className="embla__slide"
                    sx={{
                      flex: '0 0 100%',
                      minWidth: 0,
                      pl: 3, // This creates the gap between slides
                      '@media (min-width: 600px)': { flex: '0 0 50%' },
                      '@media (min-width: 900px)': { flex: '0 0 25%' }
                    }}
                  >
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'background-color 0.2s ease, border-color 0.2s ease',
                        '&:hover': {
                          bgcolor: 'm3.surfaceContainerLow',
                          borderColor: 'm3.outline',
                          '& .card-avatar': { transform: 'scale(1.05)' },
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3, flexGrow: 1 }}>

                        {/* Avatar; everyone in the directory is verified */}
                        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                          <Box sx={{ position: 'relative' }}>
                            <Avatar
                              className="card-avatar"
                              src={educator.profile_image || undefined}
                              alt={fullName}
                              sx={{ width: 80, height: 80, bgcolor: 'm3.primaryContainer', color: 'm3.onPrimaryContainer', fontSize: '1.75rem', transition: 'transform 0.25s ease' }}
                            >
                              {getInitial(fullName)}
                            </Avatar>
                            <Box sx={{ position: 'absolute', bottom: 0, left: 0, bgcolor: 'background.paper', color: 'primary.main', borderRadius: '50%', display: 'flex' }} title="موثّق">
                              <BadgeCheck size={24} aria-label="موثّق" />
                            </Box>
                          </Box>
                        </Box>

                        {/* Header Info */}
                        <Typography variant="h5" component="h3" align="center" gutterBottom>
                          {fullName}
                        </Typography>

                        <Stack direction="row" spacing={2} justifyContent="center" mt={2} mb={2} flexWrap="wrap">
                          {educator.governorate_name_ar && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <Box component="span" sx={{ display: 'inline-flex', color: 'text.secondary' }}><MapPin size={16} aria-hidden /></Box>
                              <Typography variant="caption" color="text.secondary">{educator.governorate_name_ar}</Typography>
                            </Box>
                          )}
                          {educator.experience_years != null && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <Box component="span" sx={{ display: 'inline-flex', color: 'text.secondary' }}><Briefcase size={16} aria-hidden /></Box>
                              <Typography variant="caption" color="text.secondary">{educator.experience_years} سنوات خبرة</Typography>
                            </Box>
                          )}
                        </Stack>

                        {/* Services Chips */}
                        {educator.subjects.length > 0 && (
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mb: 3 }}>
                            {educator.subjects.slice(0, 3).map((subject) => (
                              <Chip key={subject.id} label={subject.name_ar} size="small" sx={{ bgcolor: 'm3.secondaryContainer', color: 'm3.onSecondaryContainer', fontWeight: 600 }} />
                            ))}
                          </Box>
                        )}

                        {/* Bio */}
                        {educator.bio && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            align="center"
                            sx={{
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden'
                            }}
                          >
                            {educator.bio}
                          </Typography>
                        )}
                      </CardContent>
                    </Card>
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* Navigation Arrows (Hidden on mobile for swipe focus) */}
          <IconButton
            onClick={scrollPrev}
            aria-label="السابق"
            sx={{ ...arrowSx, right: -20 }}
          >
            <ChevronRight />
          </IconButton>
          <IconButton
            onClick={scrollNext}
            aria-label="التالي"
            sx={{ ...arrowSx, left: -20 }}
          >
            <ChevronLeft />
          </IconButton>

        </Box>

        {/* Pagination Dots */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 4 }}>
          {scrollSnaps.map((_, index) => (
            <Box
              key={index}
              onClick={() => scrollTo(index)}
              sx={{
                width: selectedIndex === index ? 24 : 8,
                height: 8,
                borderRadius: 4,
                bgcolor: selectedIndex === index ? 'primary.main' : 'm3.outlineVariant',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
            />
          ))}
        </Box>

      </Container>
    </Box>
  );
}
