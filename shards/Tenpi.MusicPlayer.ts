export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebits',
		repo: 'Music-Player',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Music-Player-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
