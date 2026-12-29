export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tetratelabs',
		repo: 'func-e',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
