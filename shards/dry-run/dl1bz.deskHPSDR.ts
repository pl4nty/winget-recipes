import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'dl1bz',
			repo: 'deskhpsdr',
			asset: /^Setup.*win64\.exe$/i,
			version: { tag: /^(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
