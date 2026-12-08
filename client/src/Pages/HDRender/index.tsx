import HeroSection from './Hero';
import Container from '../../Components/UI/Container';
import HDRenderImages from './ImageSection';
import HDRenderVideos from './VideoSection';
import HDRenderSplat from './SplatSection';
import MultiSceneSection from './MultiSceneSection';
import ProductContextSection from './ProductContextSection';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';

const HDRender = () => {
  useDocumentMetadata(ROUTES_METADATA['/hd-render']);

  return (
    <>
      <Container>
        <HeroSection />
        <HDRenderSplat />
        <MultiSceneSection />
        <ProductContextSection />
        <HDRenderImages />
        <HDRenderVideos />
      </Container>
    </>
  );
};

export default HDRender;
