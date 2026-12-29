export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'conda-forge',
		repo: 'miniforge',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
