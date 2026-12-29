export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnEvilBurrito',
		repo: 'win_power_monitor',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^wpm-v\d+(?:[._]\d+)*-windows-x64\.zip$/i,
		perPage: 100,
	},
});
