export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deezer',
		repo: 'caupain',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
