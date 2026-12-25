export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TranslucentTB',
		repo: 'TranslucentTB',
	},
	version: '{version}.0.0',
	urls: [
		'https://github.com/TranslucentTB/TranslucentTB/releases/download/{github.rawTag}/bundle.msixbundle',
	],
});
