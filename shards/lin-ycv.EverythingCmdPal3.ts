import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'lin-ycv',
			repo: 'EverythingCommandPalette',
			asset: /^VictorLin\.EverythingCP3_.*_x64__.*\.msix$/i,
			version: { asset: /_(\d+(?:\.\d+)+)_x64/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: ({ data: { releaseNotesUrl } }) => ({ releaseNotesUrl }),
});
