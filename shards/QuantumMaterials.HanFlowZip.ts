import { filenameVersion } from '../scripts/shards-lib/filenameVersion';

export default defineShard({
	strategy: () => filenameVersion('https://hanflowpc.com/dl/zip/', /Setup-(\d+(?:\.\d+)+)\.exe/),
	urls: ['https://hanflowpc.com/dl/zip/HanFlowZip-Setup-{version}.exe'],
});
