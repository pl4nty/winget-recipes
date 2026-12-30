export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hollerbell.com/dl/SHA256SUMS.txt',
		regex: /(?<hash>[0-9a-f]{64})\s+Holler Bell_(?<version>\d+(?:\.\d+)+)_x64-setup\.exe/,
	},
	urls: [
		'https://update.hollerbell.com/solo/dl/{captures.hash}/Holler%20Bell_{version}_x64-setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/hollerbell/holler-bell/releases/tag/v{version}',
	},
});
