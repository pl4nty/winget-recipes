export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'compose-generator',
		repo: 'ccom',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
