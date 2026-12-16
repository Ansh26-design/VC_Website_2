import { Box, Typography, Stack } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import type { RootState } from '../../Redux/Store';
import { getColors } from './theme';

const bullets = [
  '⁠Streamline the approval process for renovation & new construction.',
  'Deliver a high-fidelity preview for stakeholder decision-making.',
  '⁠Photorealistic rendering of images, videos & interactive walkthroughs.',
  '⁠Reduce decision-making time & guesswork.',
];

export default function HeroSection() {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const colors = getColors(dark);

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          gap: { xs: 6, md: 8 },
          py: { xs: 8, md: 10 },
          minHeight: { md: 'calc(100dvh - 160px)' },
        }}
      >
        {/* ── LEFT COLUMN ── */}
        <Box sx={{ flex: 1 }}>
          {/* Heading */}
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontSize: 'var(--fs-display)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              mb: 4,
            }}
          >
            <span style={{ color: colors.FONT_PRIMARY }}>Spaces365</span>
            <br />
            <span style={{ color: colors.FONT_PRIMARY }}>HD Renders</span>
          </Typography>

          {/* Bullet points */}
          <Stack spacing={2} sx={{ mb: 5 }}>
            {bullets.map((text, i) => (
              <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <CheckCircle
                  sx={{ fontSize: 20, color: colors.PRIMARY, mt: '2px', flexShrink: 0 }}
                />
                <Typography variant="body1" sx={{ lineHeight: 1.6, color: colors.FONT_PRIMARY }}>
                  {text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* ── RIGHT COLUMN – image ── */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box
            component="img"
            src="https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/HDRenderImageAssets/heroImage.webp"
            alt="HD product visualization"
            sx={{
              width: '100%',
              height: { xs: 280, md: 400 },
              objectFit: 'contain',
              borderRadius: '8px',
              display: 'block',
            }}
          />
        </Box>
      </Box>
    </>
  );
}
