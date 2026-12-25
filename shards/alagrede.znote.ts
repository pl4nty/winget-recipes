export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alagrede',
		repo: 'znote-app',
	},
	urls: [
		'https://github.com/alagrede/znote-app/releases/download/{github.rawTag}/znote-Setup-{version}.exe',
	],
});
