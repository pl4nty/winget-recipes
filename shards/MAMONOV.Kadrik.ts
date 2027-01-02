import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'evgeniymamonov1988z-creator',
			repo: 'kadrik',
			asset: /^Ustanovka\.Demo\.Kadrik\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
