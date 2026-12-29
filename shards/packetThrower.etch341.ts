export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'packetThrower',
		repo: 'etch341',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
