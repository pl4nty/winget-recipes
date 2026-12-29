export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'WimManager',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^wimmanager-windows-x64\.zip$/i,
		perPage: 100,
	},
});
