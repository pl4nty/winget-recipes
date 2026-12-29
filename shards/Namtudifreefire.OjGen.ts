export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Namtudifreefire',
		repo: 'OjGen-New',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
