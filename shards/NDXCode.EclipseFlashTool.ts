export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'NDXCode',
		repo: 'Eclipse-Flash-Tool',
		method: 'api-latest',
		assetRegex: /^Eclipse\.Flash\.Tool-v[\w.-]+\.exe$/,
	},
});
