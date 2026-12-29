export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Shadoww23',
		repo: 'releaseguard',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-alpha$)/,
		assetRegex: /^ReleaseGuard-\d+(?:[._]\d+)*-alpha-win64\.zip$/i,
		perPage: 100,
	},
});
