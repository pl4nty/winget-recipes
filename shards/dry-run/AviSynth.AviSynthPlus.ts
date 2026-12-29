export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'AviSynth',
		repo: 'AviSynthPlus',
		method: 'api-latest',
		assetRegex: /^AviSynthPlus_[\d.]+_\d+\.exe$/i,
	},
});
