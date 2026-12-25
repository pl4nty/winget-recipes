export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'silexlabs',
		repo: 'silex-desktop',
	},
	urls: [
		'https://github.com/silexlabs/silex-desktop/releases/download/{github.rawTag}/silex-desktop-Setup-{version}.exe',
	],
});
