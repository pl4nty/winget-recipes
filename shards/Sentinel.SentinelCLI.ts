export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sentinel-official',
		repo: 'sentinel-dvpncli',
		method: 'api-sort',
		assetRegex: /\.exe$/i,
		perPage: 100,
	},
});
