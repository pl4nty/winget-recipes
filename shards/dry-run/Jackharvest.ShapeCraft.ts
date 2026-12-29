export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jackharvest',
		repo: 'shapecraft',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.(?:exe|msi)$/i,
	},
});
