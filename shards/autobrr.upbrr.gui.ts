export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'autobrr',
		repo: 'upbrr',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
