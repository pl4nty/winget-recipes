export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abedegno',
		repo: 'borland-reborn',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^bcc20-v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^bcc20-windows-x86_64\.zip$/i,
		perPage: 100,
	},
});
