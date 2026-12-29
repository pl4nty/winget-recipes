export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'microsoft',
		repo: 'ntttcp',
		method: 'api-latest',
		assetRegex: /^(?:ntttcp\.exe|ntttcp_arm64\.exe)$/i,
	},
});
