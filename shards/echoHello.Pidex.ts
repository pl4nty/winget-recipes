export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'echohello-dev',
		repo: 'pidex',
		method: 'api-latest',
		assetRegex: /^pidex-win-x64\.exe$/i,
	},
});
