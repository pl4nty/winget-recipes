export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'psychopy',
		repo: 'psychopy',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^StandalonePsychoPy-\d+(?:[._]\d+)*-win64-3\.10\.exe$/i,
		perPage: 100,
	},
});
