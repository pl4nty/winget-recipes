export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stacks-task-manager',
		repo: 'stacks',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Stacks-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
