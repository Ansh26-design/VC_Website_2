import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import type { RootState } from '../../Redux/Store';
import { getColors } from './theme';
import GaussianSplatViewer from '../../Components/GaussianSplatViewer/GaussianSplatViewer';

export default function HDRenderSplat() {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const colors = getColors(dark);

  return (
    <Box
      sx={{
        py: { xs: 8, md: 10 },
        minHeight: { md: 'calc(100dvh - 160px)' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* ── Heading ── */}
      <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 6 } }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            color: colors.FONT_PRIMARY,
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            lineHeight: 1.2,
            mb: 2,
          }}
        >
          Interactive Photorealistic Walkthrough
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: dark ? 'rgba(255,255,255,0.7)' : 'rgba(9,11,13,0.7)',
            maxWidth: 600,
            mx: 'auto',
            fontSize: { xs: '0.95rem', md: '1.05rem' },
            lineHeight: 1.6,
          }}
        >
          Interact with physically accurate 3D reconstructed spaces in real-time. Drag to rotate,
          WASD keys to fly, and explore every detail.
        </Typography>
      </Box>

      {/* ── Splat Viewer Container ── */}
      <Box
        sx={{
          width: '100%',
          maxWidth: '960px',
          mx: 'auto',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: dark ? '0 12px 40px rgba(0,0,0,0.5)' : '0 12px 40px rgba(0,0,0,0.15)',
        }}
      >
        <GaussianSplatViewer />
      </Box>
    </Box>
  );
}
