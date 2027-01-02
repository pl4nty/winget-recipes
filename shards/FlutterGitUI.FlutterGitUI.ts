import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'kartalbas',
			repo: 'flutter-gitui',
			asset: /windows\.zip$/,
			version: { tag: /^v(\d+(?:\.\d+)+(?:-alpha)?)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
