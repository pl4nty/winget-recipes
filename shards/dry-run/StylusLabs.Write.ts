export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'styluslabs',
		repo: 'Write',
		method: 'api-latest',
		assetRegex: /^write-[\da-f]+\.msi$/i,
	},
});
