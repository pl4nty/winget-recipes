import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'verdictan',
			repo: 'packages',
			asset: /^verdictan-(?:x86_64|aarch64)-pc-windows-msvc\.zip$/,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/verdictan/packages/releases/tag/v{version}',
	},
});
