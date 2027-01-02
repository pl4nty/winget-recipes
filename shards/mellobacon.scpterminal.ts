export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'mellobacon',
		repo: 'scp-terminal',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^scpterminal\.\d+(?:[._]\d+)*\.msi$/i,
		perPage: 100,
	},
});
