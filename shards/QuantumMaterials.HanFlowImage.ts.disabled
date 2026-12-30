import { filenameVersion } from '../scripts/shards-lib/filenameVersion';

export default defineShard({
	strategy: () => filenameVersion('https://hanflowpc.com/dl/image/', /Setup (\d+(?:\.\d+)+)\.exe/),
	urls: ['https://hanflowpc.com/dl/image/HanFlow%20Image%20Setup%20{version}.exe'],
});
