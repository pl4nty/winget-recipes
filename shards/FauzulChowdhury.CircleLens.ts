export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fauzulkc',
		repo: 'circle-lens',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
