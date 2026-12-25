export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ModelioOpenSource',
		repo: 'Modelio',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^Modelio-Open-Source-[\w.+-]+_64\.exe$/i,
	},
});
