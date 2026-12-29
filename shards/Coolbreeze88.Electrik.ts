export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Coolbreeze88',
		repo: 'electrik',
		method: 'api-latest',
		assetRegex: /^Electrik\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
