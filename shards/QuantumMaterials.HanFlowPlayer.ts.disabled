import { filenameVersion } from '../scripts/shards-lib/filenameVersion';

export default defineShard({
	strategy: () => filenameVersion('https://hanflowpc.com/dl/player/', /Setup (\d+(?:\.\d+)+)\.exe/),
	urls: ['https://hanflowpc.com/dl/player/HanFlow%20Player%20Setup%20{version}.exe'],
});
