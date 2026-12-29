export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abedegno',
		repo: 'borland-reborn',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
