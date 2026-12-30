import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'kylon',
			repo: 'Sharedown',
			asset: /setup.*\.exe$/i,
			version: { tag: /^(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: { releaseNotesUrl: 'https://github.com/kylon/Sharedown/releases' },
});
