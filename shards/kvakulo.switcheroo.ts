export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'kvakulo',
		repo: 'Switcheroo',
		method: 'api-latest',
		assetRegex: /^switcheroo-setup\.exe$/i,
	},
});
