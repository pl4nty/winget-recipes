import { filenameVersion } from '../scripts/shards-lib/filenameVersion';

export default defineShard({
	strategy: () => filenameVersion('https://hanflowpc.com/dl/cut/', /Setup (\d+(?:\.\d+)+)\.exe/),
	urls: ['https://hanflowpc.com/dl/cut/HanFlow%20Cut%20Setup%20{version}.exe'],
});
