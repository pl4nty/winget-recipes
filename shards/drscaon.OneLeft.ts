import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'drscaon',
			repo: 'electron-react-one-left-game',
			asset: /setup.*\.exe$/i,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl:
			'https://github.com/drscaon/electron-react-one-left-game/releases/tag/v{version}',
	},
});
