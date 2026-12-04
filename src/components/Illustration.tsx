import {Img, staticFile, useCurrentFrame, spring, useVideoConfig, interpolate} from 'remotion';

export const Illustration: React.FC<{src: string, startFrame: number}> = ({src, startFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const imgOpacity = interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
    extrapolateRight: 'clamp',
  });
  
  const imgScale = spring({frame: frame - startFrame, fps, config: {damping: 15}});

  // Efek melayang halus (Floating effect)
  const floatY = Math.sin((frame - startFrame) / 20) * 10;

  return (
    <div style={{
      position: 'absolute', top: '25%', left: '15%', width: '70%',
      display: 'flex', justifyContent: 'center', alignItems: 'center'
    }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%', objectFit: 'contain',
          opacity: imgOpacity,
          transform: `scale(${imgScale}) translateY(${floatY}px)`
        }}
      />
    </div>
  );
};
