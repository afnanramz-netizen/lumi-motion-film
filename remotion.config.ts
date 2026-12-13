import {Config} from '@remotion/cli/config';
import {existsSync} from 'node:fs';

// ---- Browser ---------------------------------------------------------------
// Remotion's downloaded Chrome Headless Shell fails to start on this machine
// ("icudtl.dat not found in bundle"), so render with the installed Google Chrome
// when it is present. Elsewhere this falls back to Remotion's default browser.
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (existsSync(CHROME)) {
  Config.setBrowserExecutable(CHROME);
  Config.setChromeMode('chrome-for-testing');
}

// ---- Output quality --------------------------------------------------------
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setCrf(16); // visually lossless-ish H.264; raise to 20 for smaller files
// PNG frames keep the file in standard limited-range yuv420p (JPEG frames end up as non-standard
// full-range yuvj420p) and avoid JPEG artefacts in the 4K master.
Config.setVideoImageFormat('png');
Config.setColorSpace('bt709');
Config.setOverwriteOutput(true);
