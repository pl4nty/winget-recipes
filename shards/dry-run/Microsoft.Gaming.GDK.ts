import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'microsoft',
			repo: 'GDK',
			asset: /^GDK_[\d.]+\.zip$/,
			version: { tag: /-v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
