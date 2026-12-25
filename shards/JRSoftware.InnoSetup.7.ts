export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'jrsoftware',
		repo: 'issrc',
		method: 'api-latest',
		assetRegex: /^(?:innosetup\-\d+\.\d+\.\d+\-x64\.exe)$/i,
	},
});
