export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nodejs.org/about/',
		regex: /\/release\/v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
		'https://nodejs.org/dist/v{version}/node-v{version}-arm64.msi',
	],
});
