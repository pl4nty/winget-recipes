export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nodejs.org/dist/v24.22.3/',
		regex: /node-v(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
		'https://nodejs.org/dist/v{version}/node-v{version}-arm64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/nodejs/node/releases/tag/v{version}',
	},
});
