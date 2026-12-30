import { filenameVersion } from '../scripts/shards-lib/filenameVersion';

export default defineShard({
	strategy: () =>
		filenameVersion('https://specstream.ai/download/windows-x64', /SpecStream-(\d+(?:\.\d+)+)-x64/),
	urls: ['https://specstream.ai/download/windows-x64/{version}'],
});
