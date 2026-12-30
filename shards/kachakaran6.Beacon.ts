import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'kachakaran6',
			repo: 'beacon',
			asset: /^Beacon-Setup-.*\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/kachakaran6/beacon/releases/tag/v{version}',
	},
});
