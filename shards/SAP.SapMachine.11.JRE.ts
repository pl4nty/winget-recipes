export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SAP',
		repo: 'SapMachine',
		method: 'api-list',
		tagRegex: /^sapmachine-/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
