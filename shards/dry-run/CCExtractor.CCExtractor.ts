export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CCExtractor',
		repo: 'ccextractor',
	},
	urls: [
		'https://github.com/CCExtractor/ccextractor/releases/download/v{version}/CCExtractor.{version}.msi',
	],
});
