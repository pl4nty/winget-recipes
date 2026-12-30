export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Xanashi',
		repo: 'Icaros',
		method: 'api-latest',
		assetRegex: /^Icaros_v[\d.]+_b\d+\.exe$/i,
	},
});
