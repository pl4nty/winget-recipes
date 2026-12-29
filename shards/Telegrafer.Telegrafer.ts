export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Timo-Weike',
		repo: 'Telegrafer',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
