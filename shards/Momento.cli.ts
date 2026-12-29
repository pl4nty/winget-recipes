export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'momentohq',
		repo: 'momento-cli',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^momento-cli-\d+(?:[._]\d+)*\.windows_x64\.msi$/i,
		perPage: 100,
	},
});
