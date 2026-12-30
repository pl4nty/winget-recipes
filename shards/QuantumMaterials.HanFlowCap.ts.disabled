import { filenameVersion } from '../scripts/shards-lib/filenameVersion';

export default defineShard({
	strategy: () => filenameVersion('https://hanflowpc.com/dl/cap/', /Setup (\d+(?:\.\d+)+)\.exe/),
	urls: ['https://hanflowpc.com/dl/cap/HanFlow%20Cap%20Setup%20{version}.exe'],
});
