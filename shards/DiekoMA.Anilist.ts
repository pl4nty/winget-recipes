import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'DiekoMA',
			repo: 'AnilistExt',
			asset: /^Anilist-Setup-.*\.exe$/i,
			version: { tag: /v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
