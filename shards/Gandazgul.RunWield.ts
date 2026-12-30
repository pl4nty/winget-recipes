export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gandazgul',
		repo: 'runwield',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^wld-v\d+(?:[._]\d+)*-windows-x64\.zip$/i,
		perPage: 100,
	},
});
