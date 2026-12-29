export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nodejs.org/blog/release/v26.15.1',
		regex: /node-v(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
		'https://nodejs.org/dist/v{version}/node-v{version}-arm64.msi',
		'https://nodejs.org/dist/v{version}/node-v{version}-win-x64.zip',
		'https://nodejs.org/dist/v{version}/node-v{version}-win-arm64.zip',
	],
});
