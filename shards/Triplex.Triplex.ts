export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pmndrs',
		repo: 'triplex',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /^Triplex-Setup-\d+(?:\.\d+)+\.exe$/i,
	},
});
