import {Composition} from 'remotion';
import {Video} from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HealthShorts"
        component={Video}
        durationInFrames={45 * 30} // 45 detik @ 30fps
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
