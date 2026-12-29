export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'dosbox-staging',
		repo: 'dosbox-staging',
		method: 'api-latest',
		assetRegex: /^dosbox-staging-windows-x64-v[\d.]+-setup\.exe$/i,
	},
});
