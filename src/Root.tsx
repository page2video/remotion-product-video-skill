import { Composition } from 'remotion';
import { ProductIntro, calculateProductIntroMetadata, type ProductVideoData } from './ProductIntro';
import sampleProduct from './data/sample-product.json';

export const RemotionRoot = () => {
  return (
    <Composition
      id="ProductIntro"
      component={ProductIntro}
      defaultProps={sampleProduct as ProductVideoData}
      fps={30}
      durationInFrames={450}
      width={1080}
      height={1920}
      calculateMetadata={calculateProductIntroMetadata}
    />
  );
};
