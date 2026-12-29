export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'wesmar',
		repo: 'wsa-next',
		method: 'api-latest',
		assetRegex: /^WSA-Next\.msi$/i,
	},
});
