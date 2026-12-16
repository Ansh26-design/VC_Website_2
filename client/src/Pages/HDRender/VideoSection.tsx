import { Box, Typography } from '@mui/material';
import { PlayArrow } from '@mui/icons-material';
import { useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../Redux/Store';
import { getColors } from './theme';
import './VideoSection.css';

type VideoItem = {
  title: string;
  type: 'living' | 'exterior' | 'office' | 'hospital' | 'hotel';
  url: string;
  thumbnail: string;
};

const BASE_URL = 'https://d3t7cnf9sa42u5.cloudfront.net/';

const videos: VideoItem[] = [
  {
    title: 'Office room',
    type: 'office',
    url: BASE_URL + 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Office.mp4',
    thumbnail: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_1.webp',
  },
  {
    title: 'Living room',
    type: 'living',
    url: BASE_URL + 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Living room.mp4',
    thumbnail: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_5.webp',
  },
  {
    title: 'Exterior view',
    type: 'exterior',
    url: BASE_URL + 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Exterior.mp4',
    thumbnail: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_3.webp',
  },
  {
    title: 'Reception lobby',
    type: 'hotel',
    url: BASE_URL + 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Hotel lobby.mp4',
    thumbnail: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_4.webp',
  },
  {
    title: 'Hospitals',
    type: 'hospital',
    url: BASE_URL + 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Hospital.mp4',
    thumbnail: 'VC_Website_lighting/websiteAssets/HDRenderImageAssets/Img_2.webp',
  },
];

const VideoModal = ({ url, title, onClose }: { url: string; title: string; onClose: () => void }) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={backdropRef}
      className="home-modal"
      onClick={(e) => e.target === backdropRef.current && onClose()}
      role="presentation"
    >
      <div className="home-modal__body">
        <button type="button" className="home-modal__close" onClick={onClose} aria-label="Close video">
          ×
        </button>
        <div className="home-modal__frame">
          {url.endsWith('.mp4') ? (
            <video src={url} title={title} controls autoPlay playsInline />
          ) : (
            <iframe
              src={url}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default function HDRenderVideos() {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const colors = getColors(dark);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setActiveIndex(index);

  const closeLightbox = () => setActiveIndex(null);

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
          HD Render Videos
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
          Experience virtual walkthroughs and cinematic sequences highlighting dynamic lighting and architectural spaces.
        </Typography>
      </Box>

      {/* ── Video Grid ── */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr 1fr',
            md: 'repeat(6, 1fr)',
          },
          gap: 3,
        }}
      >
        {videos.map((item, index) => (
          <Box
            key={index}
            sx={{
              gridColumn: {
                xs: 'span 1',
                sm: 'span 1',
                md: index < 3 ? 'span 2' : 'span 3',
              },
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '8px',
              cursor: 'pointer',
              aspectRatio: '16/9',
              boxShadow: '0 4px 20px rgba(20, 33, 61, 0.08)',
              border: `1px solid ${colors.PRIMARY}15`,
              transition: 'transform 0.35s ease, box-shadow 0.35s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: dark ? '0 12px 30px rgba(255,255,255,0.08)' : '0 12px 30px rgba(20, 33, 61, 0.15)',
                '& img': {
                  transform: 'scale(1.04)',
                },
                '& .play-button': {
                  backgroundColor: colors.PRIMARY,
                  transform: 'translate(-50%, -50%) scale(1.1)',
                }
              },
            }}
            onClick={() => openLightbox(index)}
          >
            {/* Thumbnail */}
            <Box
              component="img"
              src={BASE_URL + item.thumbnail}
              alt={item.title}
              loading="lazy"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.35s ease',
              }}
            />

            {/* Play Button Overlay */}
            <Box
              className="play-button"
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 56,
                height: 56,
                borderRadius: '18px',
                backgroundColor: 'rgba(20, 33, 61, 0.65)',
                backdropFilter: 'blur(4px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                transition: 'all 0.3s ease',
                border: '2px solid rgba(255,255,255,0.4)',
              }}
            >
              <PlayArrow sx={{ fontSize: 28, ml: 0.5 }} />
            </Box>
          </Box>
        ))}
      </Box>

      {/* ── Video Modal ── */}
      {activeIndex !== null && (
        <VideoModal
          url={videos[activeIndex].url}
          title={videos[activeIndex].title}
          onClose={closeLightbox}
        />
      )}
    </Box>
  );
}
