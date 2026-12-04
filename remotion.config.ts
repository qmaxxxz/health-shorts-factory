import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// Optimasi untuk Termux (RAM terbatas)
Config.setConcurrency(1); 
