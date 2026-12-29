export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SlimeSS9hang',
		repo: 'SlimeSS',
		method: 'api-latest',
		assetRegex: /^SlimeSS-Setup-\d+(?:[._]\d+)*\.exe$/i,
	},
});
