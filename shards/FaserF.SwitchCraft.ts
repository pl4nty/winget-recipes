import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'FaserF',
			repo: 'SwitchCraft',
			asset: /^SwitchCraft-(?:Setup|windows)\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/FaserF/SwitchCraft/releases/tag/v{version}',
	},
});
