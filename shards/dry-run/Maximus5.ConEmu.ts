export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'ConEmu',
		repo: 'ConEmu',
		method: 'api-latest',
		assetRegex: /^ConEmuSetup\.\d+\.exe$/i,
	},
});
