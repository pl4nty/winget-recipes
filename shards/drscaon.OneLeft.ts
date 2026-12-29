export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'drscaon',
		repo: 'electron-react-one-left-game',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^OneLeft\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
