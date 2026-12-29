export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SujithShalitha',
		repo: 's-converter-releases',
	},
	urls: [
		'https://github.com/SujithShalitha/s-converter-releases/releases/download/v{version}/S-Converter-Setup-{version}.exe',
	],
});
