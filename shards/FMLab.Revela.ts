export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fmesasc',
		repo: 'revela',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.(?:exe|msi)$/i,
	},
});
