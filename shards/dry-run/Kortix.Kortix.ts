export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kortix-ai',
		repo: 'CompanyOS',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Kortix-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
