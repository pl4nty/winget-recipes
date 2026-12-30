export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FrankRay78',
		repo: 'NetPace',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:netpace-\d+(?:[._]\d+)*-win-x64-aot\.zip|netpace-\d+(?:[._]\d+)*-win-arm64-aot\.zip)$/i,
		perPage: 100,
	},
});
