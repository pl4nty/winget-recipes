export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/download-center/',
		regex: /devo-cli-win-x64-(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		'https://cdn.devolutions.net/download/devo-cli-win-x64-{version}.zip',
		'https://cdn.devolutions.net/download/devo-cli-win-arm64-{version}.zip',
	],
});
