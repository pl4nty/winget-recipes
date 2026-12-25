export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maxrave-dev',
		repo: 'SimpMusic',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /\.msi$/i,
	},
});
