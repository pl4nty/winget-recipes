export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'mellobacon',
		repo: 'scp-terminal',
		method: 'api-latest',
		assetRegex: /^scpterminal\.\d+(?:[._]\d+)*\.msi$/i,
	},
});
