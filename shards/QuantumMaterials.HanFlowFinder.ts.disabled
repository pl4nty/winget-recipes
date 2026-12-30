import { filenameVersion } from '../scripts/shards-lib/filenameVersion';

export default defineShard({
	strategy: () => filenameVersion('https://hanflowpc.com/dl/finder/', /Setup (\d+(?:\.\d+)+)\.exe/),
	urls: ['https://hanflowpc.com/dl/finder/HanFlow%20Finder%20Setup%20{version}.exe'],
});
