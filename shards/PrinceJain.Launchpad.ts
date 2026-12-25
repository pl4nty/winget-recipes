export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'product-noob',
		repo: 'launchpad-app',
		method: 'api-sort',
		assetRegex: /^Launchpad\.Setup\.[\d.]+\.exe$/i,
	},
});
