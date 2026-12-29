export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'kvakulo',
		repo: 'Switcheroo',
		method: 'api-latest',
		assetRegex: /^switcheroo-setup\.exe$/i,
	},
});
