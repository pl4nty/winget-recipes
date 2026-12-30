export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenListTeam',
		repo: 'OpenList',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:openlist-windows-386-lite\.zip|openlist-windows-amd64-lite\.zip|openlist-windows-arm64-lite\.zip)$/i,
		perPage: 100,
	},
});
