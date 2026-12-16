import {
  Box,
  Typography,
  ImageList,
  ImageListItem,
  Modal,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Close, ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../Redux/Store';
import { getColors } from './theme';

type ImageItem = {
  img: string;
  title: string;
  desc: string;
  rows?: number;
  cols?: number;
};

const BASE_URL = 'https://d3t7cnf9sa42u5.cloudfront.net/';
const getImageUrl = (image: string | undefined) => {
  if (!image) return undefined;
  return image.startsWith('/') ? image : BASE_URL + image;
};

const IMAGE_ASSETS = [
  {
    img: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_1.webp',
    title: 'Office room',
    desc: 'Office Room',
  },
  {
    img: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_2.webp',
    title: 'Hospital room',
    desc: 'Hospitals',
  },
  {
    img: '/rainy-suburban-streetlight-reflections.png',
    title: 'Rainy suburban streetlight reflections',
    desc: 'Rainy suburban street with streetlight reflections on wet pavement.',
  },
  {
    img: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_4.webp',
    title: 'Reception lobby',
    desc: 'Reception Lobby',
  },
  {
    img: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_5.webp',
    title: 'Living room',
    desc: 'Living Room',
  },
  {
    img: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/0008.png',
    title: 'Luxury living room',
    desc: 'Luxury Living Room',
  },
  {
    img: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/0009.png',
    title: 'Modern living room',
    desc: 'Modern Living Room',
  },
];

const LAYOUT_SLOTS = [
  { rows: 2, cols: 2 },
  { rows: 1, cols: 1 },
  { rows: 1, cols: 1 },
  { rows: 3, cols: 2 },
  { rows: 2, cols: 2 },
  { rows: 2, cols: 2 },
  { rows: 2, cols: 2 },
];

const shuffleArray = <T,>(array: T[]): T[] => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export default function HDRenderImages() {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const colors = getColors(dark);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Shuffle images on initial mount (in state initializer so it doesn't shuffle on every re-render)
  const [shuffledImages] = useState<ImageItem[]>(() => {
    const shuffledAssets = shuffleArray(IMAGE_ASSETS);
    return shuffledAssets.map((asset, index) => ({
      ...asset,
      ...LAYOUT_SLOTS[index],
    }));
  });

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const goPrev = () =>
    setLightboxIndex((prev) => (prev - 1 + shuffledImages.length) % shuffledImages.length);

  const goNext = () => setLightboxIndex((prev) => (prev + 1) % shuffledImages.length);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'Escape') closeLightbox();
  };

  return (
    <Box sx={{
      py: { xs: 8, md: 10 },
      minHeight: { md: 'calc(100dvh - 160px)' },
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}>
      {/* ── Heading ── */}
      <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 6 } }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            color: colors.FONT_PRIMARY,
            fontSize: 'var(--fs-headline)',
            lineHeight: 1.18,
            letterSpacing: '-0.02em',
            mb: 2,
          }}
        >
          HD Render Images
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: dark ? 'rgba(255,255,255,0.7)' : 'rgba(20, 33, 61, 0.7)',
            maxWidth: 600,
            mx: 'auto',
            fontSize: 'var(--fs-body)',
            lineHeight: 1.6,
          }}
        >
          Explore our collection of high-fidelity, photorealistic 3D renders simulating real-world lighting, textures, and materials.
        </Typography>
      </Box>

      {/* ── Image Grid ── */}
      <ImageList variant={isMobile ? 'standard' : 'quilted'} cols={isMobile ? 1 : 4} gap={12}>
        {shuffledImages.map((item, i) => (
          <ImageListItem
            key={i}
            cols={isMobile ? 1 : (item.cols || 1)}
            rows={isMobile ? 1 : (item.rows || 1)}
            onClick={() => openLightbox(i)}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '8px',
              cursor: 'zoom-in',
              aspectRatio: isMobile ? '16/9' : 'auto',
              '&:hover img': {
                transform: 'scale(1.04)',
              },
            }}
          >
            <img
              src={getImageUrl(item.img)}
              alt={item.title}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.35s ease',
              }}
            />

          </ImageListItem>
        ))}
      </ImageList>

      {/* ── Lightbox Modal ── */}
      <Modal open={lightboxOpen} onClose={closeLightbox}>
        <Box
          onKeyDown={handleKeyDown}
          tabIndex={0}
          sx={{
            position: 'fixed',
            inset: 0,
            bgcolor: 'rgba(20, 33, 61, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            outline: 'none',
          }}
          onClick={closeLightbox}
        >
          {/* Close button */}
          <IconButton
            onClick={closeLightbox}
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              color: '#FFFFFF',
              bgcolor: 'rgba(255,255,255,0.1)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
            }}
          >
            <Close />
          </IconButton>

          {/* Prev arrow */}
          <IconButton
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            sx={{
              position: 'absolute',
              left: { xs: 8, md: 24 },
              color: '#FFFFFF',
              bgcolor: 'rgba(255,255,255,0.1)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
            }}
          >
            <ArrowBackIos sx={{ fontSize: 20 }} />
          </IconButton>

          {/* Image */}
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              maxWidth: '85vw',
              maxHeight: '85vh',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 32px 80px rgba(20, 33, 61, 0.8)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <img
              src={getImageUrl(shuffledImages[lightboxIndex]?.img)}
              alt={shuffledImages[lightboxIndex]?.title}
              style={{
                maxWidth: '85vw',
                maxHeight: '85vh',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </Box>

          {/* Next arrow */}
          <IconButton
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            sx={{
              position: 'absolute',
              right: { xs: 8, md: 24 },
              color: '#FFFFFF',
              bgcolor: 'rgba(255,255,255,0.1)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
            }}
          >
            <ArrowForwardIos sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </Modal>
    </Box>
  );
}
