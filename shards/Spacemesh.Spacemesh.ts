import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'spacemeshos',
			repo: 'smapp',
			asset: /setup.*\.exe$/i,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: ({ data: { releaseNotesUrl } }) => ({ releaseNotesUrl }),
});
