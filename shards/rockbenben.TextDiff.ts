export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockbenben',
		repo: 'text-diff',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
