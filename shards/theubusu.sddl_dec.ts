import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'theubusu',
			repo: 'sddl_dec',
			asset: /windows.*\.zip$/i,
			version: { tag: /^release_(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: ({ data: { releaseNotesUrl } }) => ({ releaseNotesUrl }),
});
