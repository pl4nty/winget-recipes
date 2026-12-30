export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BeetleBot',
		repo: 'FountCLI',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Fount-Windows-Installer\.msi$/i,
		perPage: 100,
	},
});
