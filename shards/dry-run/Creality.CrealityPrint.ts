export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CrealityOfficial',
		repo: 'CrealityPrint',
		method: 'api-latest',
		assetRegex: /^CrealityPrint_[\d.]+_Release\.exe$/,
	},
});
