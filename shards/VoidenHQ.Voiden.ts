export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VoidenHQ',
		repo: 'voiden',
		method: 'api-latest',
		assetRegex: /^Voiden\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
