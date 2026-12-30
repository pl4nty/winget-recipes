export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PeterStrick',
		repo: 'ViVeTool-GUI',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^ViVeTool\.GUI\.Setup\.exe$/i,
		perPage: 100,
	},
});
