export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AzmxAI',
		repo: 'kosa8-releases',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
