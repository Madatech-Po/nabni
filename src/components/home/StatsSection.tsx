import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import SchoolRounded from '@mui/icons-material/SchoolRounded';
import DescriptionRounded from '@mui/icons-material/DescriptionRounded';
import PlaceRounded from '@mui/icons-material/PlaceRounded';
import HandshakeRounded from '@mui/icons-material/HandshakeRounded';
import type { ReactNode } from 'react';
import type { PublicHomeStats } from '@/types/database';
import { containerSx, type Tone } from '@/theme/tones';

interface StatCard {
  key: keyof PublicHomeStats;
  icon: ReactNode;
  label: string;
  tone: Tone;
}

// Real counts from public_home_stats() (NAB-123). It is a pilot, so the numbers are small:
// they are shown as they are, without "+" or rounding up.
const CARDS: StatCard[] = [
  { key: 'verified_active_educators', icon: <SchoolRounded />, label: 'متخصص موثّق على يَنبوع', tone: 'primary' },
  { key: 'open_requests', icon: <DescriptionRounded />, label: 'طلب مفتوح الآن', tone: 'tertiary' },
  { key: 'governorates_covered', icon: <PlaceRounded />, label: 'محافظة يعمل فيها متخصصونا', tone: 'secondary' },
  { key: 'accepted_offers_total', icon: <HandshakeRounded />, label: 'اتفاق تم بين ولي أمر ومتخصص', tone: 'primary' },
];

export default function StatsSection({ stats }: { stats: PublicHomeStats | null }) {
  // No numbers (the call failed): hide the section rather than show invented ones.
  if (!stats) return null;

  // A zero says nothing useful to a visitor, so only counts above zero get a card.
  const cards = CARDS.filter((card) => stats[card.key] > 0);
  if (cards.length === 0) return null;

  return (
    <Box component="section" aria-label="يَنبوع بالأرقام" sx={{ py: 8, bgcolor: 'm3.surfaceContainerLow' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="center">
          {cards.map((card) => (
            <Grid item xs={12} sm={6} md={3} key={card.key}>
              <Paper
                elevation={0}
                sx={{ p: 3, textAlign: 'center', borderRadius: '12px', bgcolor: 'background.paper', height: '100%' }}
              >
                <Box
                  sx={[
                    containerSx(card.tone),
                    { width: 56, height: 56, borderRadius: '16px', mx: 'auto', mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' },
                  ]}
                >
                  {card.icon}
                </Box>
                <Typography variant="h2" component="p" color="text.primary" gutterBottom>
                  {stats[card.key].toLocaleString('ar-EG')}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {card.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
