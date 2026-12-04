import {useCurrentFrame, spring, useVideoConfig, interpolate} from 'remotion';

export const AnimatedText: React.FC<{text: string, startFrame: number, highlightWords?: string[]}> = ({text, startFrame, highlightWords = []}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  
  const words = text.split(' ');
  
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px'}}>
      {words.map((word, i) => {
        const wordFrame = frame - startFrame - (i * 3); // Delay antar kata
        const scale = spring({frame: wordFrame, fps, config: {damping: 12}});
        const opacity = interpolate(wordFrame, [0, 5], [0, 1]);
        
        // Highlight kata tertentu
        const cleanWord = word.replace(/[.,!?]/g, '');
        const isHighlight = highlightWords.includes(cleanWord);

        return (
          <span key={i} style={{
            display: 'inline-block',
            opacity,
            transform: `scale(${scale})`,
            color: isHighlight ? '#e94560' : '#ffffff', // Warna merah aksen
            fontSize: 55,
            fontWeight: 'bold',
            fontFamily: 'sans-serif',
            textShadow: '0 4px 10px rgba(0,0,0,0.5)'
          }}>
            {word}
          </span>
        );
      })}
    </div>
  );
};
