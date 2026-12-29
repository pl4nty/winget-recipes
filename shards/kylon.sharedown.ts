export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kylon',
		repo: 'Sharedown',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^sharedown\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
