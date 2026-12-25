export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hirosystems',
		repo: 'chainhook',
		assetRegex: /^chainhook-windows-x64\.msi$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
