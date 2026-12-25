export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gunnsticles',
		repo: 'homebrew-postgunn',
	},
	urls: [
		'https://github.com/gunnsticles/homebrew-postgunn/releases/download/{github.rawTag}/Postgunn-Setup-{version}.exe',
	],
});
