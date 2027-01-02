import { filenameVersion } from '../scripts/shards-lib/filenameVersion';

export default defineShard({
	strategy: () =>
		filenameVersion(
			'https://tikarcade.appsolves.dev/api/v1/releases/download/latest',
			/_v(\d+(?:\.\d+)+)_setup/,
		),
	urls: ['https://tikarcade.appsolves.dev/api/v1/releases/download/latest'],
});
