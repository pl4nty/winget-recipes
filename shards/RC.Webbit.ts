export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ravitz-Computers',
		repo: 'webbit',
		method: 'api-list',
		kind: 'all',
		tagRegex: /-beta\.\d+$/,
		assetRegex: /^Webbit-.*Setup\.exe$/i,
	},
});
