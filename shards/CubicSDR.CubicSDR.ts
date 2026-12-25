export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cjcliffe',
		repo: 'CubicSDR',
		method: 'api-sort',
		assetRegex: /win|\.(exe|msi|zip)$/i,
	},
});
