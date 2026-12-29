export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasperdevs',
		repo: 'yoink',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^(?:Yoink-win-x64\.zip|Yoink-win-x86\.zip|Yoink-win-arm64\.zip)$/i,
		perPage: 100,
	},
});
