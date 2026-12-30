import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'CircleCI-Public',
			repo: 'circleci-cli',
			asset: /^circleci-cli_.*_windows_(?:arm64|amd64)\.zip$/,
			version: { tag: /^v(\d+(?:\.\d+)+-pre)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/CircleCI-Public/circleci-cli/releases/tag/v{version}',
	},
});
