export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pokerth',
		repo: 'pokerth',
		method: 'api-latest',
		assetRegex: /^PokerTH-Combined-.*-Setup\.exe$/i,
	},
});
