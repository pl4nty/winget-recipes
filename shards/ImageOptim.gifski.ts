export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ImageOptim',
		repo: 'gifski',
		assetRegex: /^gifski_[\w.+-]+_x64_en-US\.msi$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
