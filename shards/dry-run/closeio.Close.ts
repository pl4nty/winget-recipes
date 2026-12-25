export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'closeio',
		repo: 'closeio-desktop-releases',
	},
	urls: [
		'https://github.com/closeio/closeio-desktop-releases/releases/download/v{version}/Close-Setup-{version}.exe',
	],
});
