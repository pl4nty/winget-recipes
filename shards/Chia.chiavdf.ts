export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chia-Network',
		repo: 'chiavdf',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^chiavdf-win64-setup\.exe$/i,
		perPage: 100,
	},
});
