export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Open-Less',
		repo: 'openless',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.(?:exe|msi)$/i,
	},
});
