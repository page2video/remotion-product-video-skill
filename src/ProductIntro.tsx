import type { CSSProperties, FC } from 'react';
import type { CalculateMetadataFunction } from 'remotion';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type ProductVideoData = {
  brand: string;
  productName: string;
  tagline: string;
  features: string[];
  cta: string;
  brandColor: string;
  logoUrl?: string;
  imageUrls: string[];
  format?: 'portrait' | 'landscape';
};

type TextScene = {
  eyebrow: string;
  title: string;
  body?: string;
};

type FeatureScene = {
  eyebrow: string;
  title: string;
  features: string[];
};

const FPS = 30;
const SCENE_SECONDS = 3;

export const calculateProductIntroMetadata: CalculateMetadataFunction<ProductVideoData> = ({ props }) => {
  const isLandscape = props.format === 'landscape';
  const sceneCount = 5;

  return {
    fps: FPS,
    durationInFrames: sceneCount * SCENE_SECONDS * FPS,
    width: isLandscape ? 1920 : 1080,
    height: isLandscape ? 1080 : 1920,
    props,
  };
};

const readableTextColor = (hex: string) => {
  const value = hex.replace('#', '');
  if (value.length !== 6) return '#ffffff';

  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

  return luminance > 0.6 ? '#111827' : '#ffffff';
};

const fitText = (text: string, portraitSize: number, landscapeSize: number, isLandscape: boolean) => {
  const base = isLandscape ? landscapeSize : portraitSize;
  if (text.length > 95) return base - 16;
  if (text.length > 70) return base - 10;
  return base;
};

const Background: FC<{ accent: string }> = ({ accent }) => (
  <AbsoluteFill
    style={{
      background:
        'linear-gradient(135deg, #0f172a 0%, #111827 40%, #18181b 100%)',
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(circle at 18% 18%, ${accent}38 0, transparent 30%), radial-gradient(circle at 82% 78%, #ffffff14 0, transparent 28%)`,
      }}
    />
  </AbsoluteFill>
);

const BrandHeader: FC<{
  brand: string;
  logoUrl?: string;
  accent: string;
  isLandscape: boolean;
}> = ({ brand, logoUrl, accent, isLandscape }) => (
  <div
    style={{
      position: 'absolute',
      top: isLandscape ? 64 : 84,
      left: isLandscape ? 72 : 64,
      right: isLandscape ? 72 : 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      color: '#ffffff',
      fontSize: isLandscape ? 28 : 26,
      fontWeight: 800,
      letterSpacing: 0,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      {logoUrl ? (
        <Img
          src={logoUrl}
          style={{
            width: isLandscape ? 56 : 64,
            height: isLandscape ? 56 : 64,
            borderRadius: 14,
            objectFit: 'contain',
            background: '#ffffff',
            padding: 8,
          }}
        />
      ) : (
        <div
          style={{
            width: isLandscape ? 56 : 64,
            height: isLandscape ? 56 : 64,
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: accent,
            color: readableTextColor(accent),
            fontSize: isLandscape ? 26 : 30,
            fontWeight: 900,
          }}
        >
          {brand.slice(0, 1).toUpperCase()}
        </div>
      )}
      <span>{brand}</span>
    </div>
  </div>
);

const resolveImageSrc = (imageUrl: string) => {
  if (imageUrl.startsWith('/')) {
    return staticFile(imageUrl.slice(1));
  }

  return imageUrl;
};

const ProductImageDeck: FC<{
  imageUrls: string[];
  isLandscape: boolean;
  progress: number;
  activeIndex: number;
}> = ({ imageUrls, isLandscape, progress, activeIndex }) => {
  if (imageUrls.length === 0) return null;

  const currentImageUrl = imageUrls[activeIndex % imageUrls.length];
  const scale = interpolate(progress, [0, 1], [1.08, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const style: CSSProperties = isLandscape
    ? {
        position: 'absolute',
        top: 118,
        bottom: 118,
        left: 80,
        width: 760,
        borderRadius: 36,
      }
    : {
        position: 'absolute',
        top: 210,
        left: 72,
        right: 72,
        height: 820,
        borderRadius: 42,
      };

  return (
    <div
      style={{
        ...style,
        overflow: 'hidden',
        background: '#f8fafc',
        boxShadow: '0 32px 90px rgba(0,0,0,0.38)',
      }}
    >
      <Img
        key={currentImageUrl}
        src={resolveImageSrc(currentImageUrl)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          padding: isLandscape ? 46 : 36,
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
};

const TextBlock: FC<{
  eyebrow: string;
  title: string;
  body?: string;
  accent: string;
  isLandscape: boolean;
  progress: number;
  bottom?: number;
}> = ({ eyebrow, title, body, accent, isLandscape, progress, bottom }) => {
  const opacity = interpolate(progress, [0, 0.18, 0.88, 1], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(progress, [0, 0.22], [42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: isLandscape ? 940 : 72,
        right: isLandscape ? 86 : 72,
        bottom: bottom ?? (isLandscape ? 150 : 150),
        color: '#ffffff',
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 24,
          color: accent,
          fontSize: isLandscape ? 24 : 25,
          fontWeight: 900,
          textTransform: 'uppercase',
        }}
      >
        <span
          style={{
            width: 52,
            height: 6,
            borderRadius: 999,
            background: accent,
          }}
        />
        {eyebrow}
      </div>
      <div
        style={{
          fontSize: fitText(title, 68, 76, isLandscape),
          lineHeight: 1.04,
          fontWeight: 900,
          letterSpacing: 0,
          maxWidth: isLandscape ? 820 : 900,
        }}
      >
        {title}
      </div>
      {body ? (
        <div
          style={{
            marginTop: 28,
            color: 'rgba(255,255,255,0.78)',
            fontSize: isLandscape ? 32 : 34,
            lineHeight: 1.22,
            fontWeight: 600,
            maxWidth: isLandscape ? 700 : 860,
          }}
        >
          {body}
        </div>
      ) : null}
    </div>
  );
};

const FeatureList: FC<{
  features: string[];
  accent: string;
  isLandscape: boolean;
  progress: number;
}> = ({ features, accent, isLandscape, progress }) => {
  const visible = features.slice(0, 3);

  return (
    <div
      style={{
        position: 'absolute',
        left: isLandscape ? 940 : 72,
        right: isLandscape ? 86 : 72,
        bottom: isLandscape ? 142 : 138,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      {visible.map((feature, index) => {
        const itemProgress = spring({
          frame: Math.max(0, progress * SCENE_SECONDS * FPS - index * 7),
          fps: FPS,
          config: {
            damping: 18,
            stiffness: 120,
          },
        });

        return (
          <div
            key={feature}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              padding: isLandscape ? '24px 28px' : '28px 30px',
              borderRadius: 24,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#ffffff',
              fontSize: isLandscape ? 30 : 32,
              fontWeight: 800,
              opacity: itemProgress,
              transform: `translateY(${interpolate(itemProgress, [0, 1], [30, 0])}px)`,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: 999,
                background: accent,
                flex: '0 0 auto',
              }}
            />
            {feature}
          </div>
        );
      })}
    </div>
  );
};

export const ProductIntro: FC<ProductVideoData> = ({
  brand,
  productName,
  tagline,
  features,
  cta,
  brandColor,
  logoUrl,
  imageUrls,
  format = 'portrait',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isLandscape = format === 'landscape';
  const sceneFrames = SCENE_SECONDS * fps;
  const scenes: Array<TextScene | FeatureScene> = [
    {
      eyebrow: brand,
      title: productName,
      body: tagline,
    },
    {
      eyebrow: 'Designed for',
      title: 'Everyday product moments that need to look premium.',
      body: features[0],
    },
    {
      eyebrow: 'Why it sells',
      title: 'Show the benefit before the customer scrolls away.',
      body: features[1],
    },
    {
      eyebrow: 'Highlights',
      title: 'Three reasons to choose it',
      features,
    },
    {
      eyebrow: 'Ready now',
      title: cta,
      body: productName,
    },
  ];
  const activeScene = Math.min(scenes.length - 1, Math.max(0, Math.floor(frame / sceneFrames)));

  return (
    <AbsoluteFill>
      <Background accent={brandColor} />
      <BrandHeader brand={brand} logoUrl={logoUrl} accent={brandColor} isLandscape={isLandscape} />
      <ProductImageDeck
        imageUrls={imageUrls}
        isLandscape={isLandscape}
        progress={frame / (sceneFrames * scenes.length)}
        activeIndex={activeScene}
      />

      {scenes.map((scene, index) => {
        const start = index * sceneFrames;
        const localFrame = frame - start;
        const progress = localFrame / sceneFrames;
        const featureItems = 'features' in scene ? scene.features : null;
        const textScene = scene as TextScene;

        return (
          <Sequence key={index} from={start} durationInFrames={sceneFrames}>
            {featureItems ? (
              <>
                <TextBlock
                  eyebrow={scene.eyebrow}
                  title={scene.title}
                  accent={brandColor}
                  isLandscape={isLandscape}
                  progress={progress}
                  bottom={isLandscape ? 560 : 560}
                />
                <FeatureList
                  features={featureItems}
                  accent={brandColor}
                  isLandscape={isLandscape}
                  progress={progress}
                />
              </>
            ) : (
              <TextBlock
                eyebrow={scene.eyebrow}
                title={scene.title}
                body={textScene.body}
                accent={brandColor}
                isLandscape={isLandscape}
                progress={progress}
              />
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
