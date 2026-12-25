export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dman95',
		repo: 'SASM',
		method: 'api-sort',
		assetRegex: /^(?:SASMSetup\d+\.exe)$/i,
	},
});
