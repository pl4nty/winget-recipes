export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hxz393',
		repo: 'BrutalityExtractor',
	},
	urls: [
		'https://github.com/hxz393/BrutalityExtractor/releases/download/v{version}/BrutalityExtractorCli.exe',
	],
});
