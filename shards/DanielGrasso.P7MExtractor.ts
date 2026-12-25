export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'daniel-g-carrasco',
		repo: 'p7m-extractor',
	},
	urls: [
		'https://github.com/daniel-g-carrasco/p7m-extractor/releases/download/{github.rawTag}/p7m-extractor-setup-{github.rawTag}-windows-x64.exe',
	],
});
