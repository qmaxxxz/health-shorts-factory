import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {AnimatedText} from './components/AnimatedText';
import {Illustration} from './components/Illustration';

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  let bgColor = '#1a1a2e';
  if (frame > 400 && frame <= 800) {
    bgColor = '#16213e';
  } else if (frame > 800) {
    bgColor = '#0f3460';
  }

  const textSpring = spring({frame: frame - 60, fps, config: {damping: 12}});
  const textY = interpolate(textSpring, [0, 1], [50, 0]); 
  const textOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill style={{backgroundColor: bgColor, overflow: 'hidden'}}>
      <div style={{
        position: 'absolute', top: 120, left: 50, width: 150, height: 8,
        backgroundColor: '#e94560', borderRadius: 10
      }} />

      <Sequence from={0}>
        <Illustration src="assets/brain-illustration.png" startFrame={30} />
      </Sequence>

      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 250}}>
        <div style={{
          width: '85%', 
          textAlign: 'center',
          opacity: textOpacity,
          transform: `translateY(${textY}px)` 
        }}>
           <AnimatedText
              text="Your brain treats negative news like a physical threat."
              startFrame={60}
              highlightWords={['negative', 'news', 'threat']}
           />
        </div>
      </AbsoluteFill>

      <Audio src={staticFile('audio/vo.mp3')} />
    </AbsoluteFill>
  );
};
