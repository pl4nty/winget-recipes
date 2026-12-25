export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'GiulianoSpaghetti',
		repo: 'numoeminformations',
		method: 'api-latest',
		assetRegex: /^numoeminformations-\d+(?:\.\d+)+-(?:amd64|arm64)\.msi$/i,
	},
});
