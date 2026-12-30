export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LlFPrograms',
		repo: 'TLFDADIDW',
		method: 'api-latest',
		assetRegex: /^TLFDADIDW_TE_Setup\.exe$/,
	},
});
