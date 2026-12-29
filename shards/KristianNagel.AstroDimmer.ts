export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thenail',
		repo: 'astrodimmer',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
