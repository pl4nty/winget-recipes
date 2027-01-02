export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'ibsorn',
		repo: 'glabels-windows',
		method: 'api-list',
		tagRegex: /^win-/,
		assetRegex: /^gLabels-[\w.-]+-win64-setup\.exe$/,
	},
});
