export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockdaboot',
		repo: 'wget2',
		method: 'api-sort',
		assetRegex: /^(?:wget\d+\.exe)$/i,
	},
});
