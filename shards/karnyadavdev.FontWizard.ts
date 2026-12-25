export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'karnyadavdev',
		repo: 'FontWizard',
		method: 'api-latest',
		assetRegex: /\.exe$/i,
	},
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{github.rawTag}',
	},
});
