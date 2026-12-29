export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eunolabs',
		repo: 'eunox',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:eunox-mcp_\d+(?:[._]\d+)*_windows_amd64\.zip|eunox-mcp_\d+(?:[._]\d+)*_windows_arm64\.zip)$/i,
		perPage: 100,
	},
});
