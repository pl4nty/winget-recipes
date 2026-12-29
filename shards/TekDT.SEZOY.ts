export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tekdt',
		repo: 'sezoybin',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-beta$)/,
		assetRegex: /^SEZOY_beta\.msi$/i,
		perPage: 100,
	},
});
