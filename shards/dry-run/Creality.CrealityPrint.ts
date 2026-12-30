export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CrealityOfficial',
		repo: 'CrealityPrint',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^CrealityPrint_[\d.]+_Release\.exe$/,
	},
});
