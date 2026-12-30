export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kairoaraujo',
		repo: 'tufie',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
