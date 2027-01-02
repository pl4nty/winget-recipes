import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'Moebits',
			repo: 'Waifu2x-GUI',
			asset: /setup.*\.exe$/i,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/Moebits/Waifu2x-GUI/releases/tag/v{version}',
	},
});
