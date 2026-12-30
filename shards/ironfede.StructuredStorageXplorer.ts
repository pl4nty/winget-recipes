export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ironfede',
		repo: 'openmcdf',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^StructuredStorageXplorer\.zip$/i,
		perPage: 100,
	},
});
