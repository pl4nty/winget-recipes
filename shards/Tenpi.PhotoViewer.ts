import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'Moebits',
			repo: 'Photo-Viewer',
			asset: /setup.*\.exe$/i,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/Moebits/Photo-Viewer/releases/tag/v{version}',
	},
});
