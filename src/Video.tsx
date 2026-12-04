import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {AnimatedText} from './components/AnimatedText';
import {Illustration} from './components/Illustration';

export const Video: React.FC = () => {
  const frame = useCurrentFrame();

  // Background berubah warna perlahan (Dark theme profesional)
  const bgColor = interpolate(frame, [0, 600, 1200], ['#1a1a2e', '#16213e', '#0f3460']);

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
        <div style={{width: '85%', textAlign: 'center'}}>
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
