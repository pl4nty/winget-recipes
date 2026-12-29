export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dl1bz',
		repo: 'deskhpsdr',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Setup-deskHPSDR-\d+(?:[._]\d+)*-win64\.exe$/i,
		perPage: 100,
	},
});
