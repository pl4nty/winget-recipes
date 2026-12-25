export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bogdanspn',
		repo: 'wallnode-releases',
	},
	urls: [
		'https://github.com/bogdanspn/wallnode-releases/releases/download/{github.rawTag}/WallnodeSetup-{version}.exe',
	],
});
