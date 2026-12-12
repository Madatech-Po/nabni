import { Alert, Box, Container, Link as MuiLink, Typography } from '@mui/material';
import Link from 'next/link';
import { LEGAL_DRAFT, LEGAL_DRAFT_NOTICE, LEGAL_LAST_UPDATED, type LegalDocument } from './legalConfig';

interface LegalPageProps {
  document: LegalDocument;
  // Defaults to LEGAL_DRAFT; only tests pass it.
  draft?: boolean;
}

// Renders the privacy policy or the terms from their section arrays (NAB-159).
export default function LegalPage({ document, draft = LEGAL_DRAFT }: LegalPageProps) {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      {draft && (
        // Tertiary container roles (not MUI's fixed warning orange) so the banner reads well in dark and light mode.
        // role="note": a static notice, not an assertive live region like MUI's default role="alert".
        <Alert
          role="note"
          severity="warning"
          sx={{
            mb: 4,
            fontWeight: 'bold',
            bgcolor: 'm3.tertiaryContainer',
            color: 'm3.onTertiaryContainer',
            border: 1,
            borderColor: 'm3.tertiary',
            '& .MuiAlert-icon': { color: 'm3.tertiary' },
          }}
        >
          {LEGAL_DRAFT_NOTICE}
        </Alert>
      )}
      <Typography variant="h1" gutterBottom sx={{ color: 'm3.primary' }}>
        {document.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        آخر تحديث: {LEGAL_LAST_UPDATED}
      </Typography>
      {document.intro.map((text) => (
        <Typography key={text} variant="body1" paragraph>
          {text}
        </Typography>
      ))}
      {document.sections.map((section, index) => (
        <Box component="section" key={section.title} sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom sx={{ color: 'm3.onSurface' }}>
            {index + 1}. {section.title}
          </Typography>
          {section.items && (
            // stylis-plugin-rtl flips left/right, so pl here renders as padding-right in RTL (the bullet side).
            <Box component="ul" sx={{ pl: 3, pr: 0, my: 1 }}>
              {section.items.map((item) => (
                <Typography key={item} component="li" variant="body1" sx={{ mb: 1 }}>
                  {item}
                </Typography>
              ))}
            </Box>
          )}
          {section.paragraphs?.map((text) => (
            <Typography key={text} variant="body1" paragraph>
              {text}
            </Typography>
          ))}
        </Box>
      ))}
      <Typography variant="body1" sx={{ mt: 4 }}>
        <MuiLink component={Link} href="/contact" underline="hover" sx={{ color: 'm3.primary' }}>
          الانتقال إلى صفحة تواصل معنا
        </MuiLink>
      </Typography>
    </Container>
  );
}
