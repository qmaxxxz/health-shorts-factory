import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {AnimatedText} from './components/AnimatedText';
import {Illustration} from './components/Illustration';

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 1. Background berubah warna perlahan
  const bgColor = interpolate(frame, [0, 600, 1200], ['#1a1a2e', '#16213e', '#0f3460'], {
    extrapolateRight: 'clamp',
  });

  // 2. Animasi Teks Storytelling (KITA PISAHKAN AGAR AMAN)
  const textSpring = spring({frame: frame - 60, fps, config: {damping: 12}});
  // Variabel textY ini menghasilkan angka murni (contoh: 50, 25, 0)
  const textY = interpolate(textSpring, [0, 1], [50, 0]); 
  const textOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill style={{backgroundColor: bgColor, overflow: 'hidden'}}>

      {/* Garis Aksen Atas */}
      <div style={{
        position: 'absolute', top: 120, left: 50, width: 150, height: 8,
        backgroundColor: '#e94560', borderRadius: 10
      }} />

      {/* ILUSTRASI (Muncul di detik 1) */}
      <Sequence from={0}>
        <Illustration src="assets/brain-illustration.png" startFrame={30} />
      </Sequence>

      {/* TEKS STORYTELLING (Muncul di detik 2) */}
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 250}}>
        <div style={{
          width: '85%', 
          textAlign: 'center',
          opacity: textOpacity,
          // textY sudah berupa ANGKA, jadi aman dimasukkan ke string px
          transform: `translateY(${textY}px)` 
        }}>
           <AnimatedText
              text="Your brain treats negative news like a physical threat."
              startFrame={60}
              highlightWords={['negative', 'news', 'threat']}
           />
        </div>
      </AbsoluteFill>

      {/* AUDIO VOICEOVER */}
      <Audio src={staticFile('audio/vo.mp3')} />

    </AbsoluteFill>
  );
};
