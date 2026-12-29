export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'psychopy',
		repo: 'psychopy',
		method: 'api-latest',
		assetRegex: /^StandalonePsychoPy-\d+(?:[._]\d+)*-win64-\d+(?:[._]\d+)*\.exe$/i,
	},
});
