import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'MarkSPowell',
			repo: 'VioLens',
			asset: /^VioLens-Setup-.*\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+(?:-[a-z]+\.\d+)?)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/MarkSPowell/VioLens/releases/tag/v{version}',
	},
});
