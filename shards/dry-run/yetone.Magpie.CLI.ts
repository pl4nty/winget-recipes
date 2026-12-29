export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yetone',
		repo: 'magpie',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^(?:magpie-cli-windows-amd64\.exe|magpie-cli-windows-arm64\.exe)$/i,
		perPage: 100,
	},
});
