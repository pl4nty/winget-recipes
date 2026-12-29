export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'Meauxsoft',
		repo: 'mo-search',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Install_Mo-Search_\d+(?:[._]\d+)*\.0\.exe$/i,
		perPage: 100,
	},
});
