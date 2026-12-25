export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ExplodingCB',
		repo: 'tempmanager',
	},
	urls: [
		'https://github.com/ExplodingCB/tempmanager/releases/download/{github.rawTag}/tempmanager-setup-{version}.exe',
	],
});
