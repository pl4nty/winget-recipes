export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'namigop',
		repo: 'FintX',
		method: 'api-latest',
		assetRegex: /^FintXSetup-win-x64\.exe$/i,
	},
});
