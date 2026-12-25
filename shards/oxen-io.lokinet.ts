export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oxen-io',
		repo: 'lokinet',
		method: 'api-sort',
		assetRegex: /\.exe$/i,
		perPage: 100,
	},
});
