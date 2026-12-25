export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TAPR',
		repo: 'OpenHPSDR-Thetis',
		method: 'api-latest',
		assetRegex: /^Thetis-v\d+(?:\.\d+)+\.x64\.msi$/i,
	},
});
