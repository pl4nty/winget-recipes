export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'skillscan',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^skillscan\.exe$/i,
		perPage: 100,
	},
});
