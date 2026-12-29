export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'JabRef',
		repo: 'jabref',
		method: 'api-latest',
		assetRegex: /^JabRef-[\d.]+\.msi$/i,
	},
});
