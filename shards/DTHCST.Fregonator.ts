export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dthcst',
		repo: 'fregonator',
		method: 'api-latest',
		assetRegex: /^(?:FREGONATOR\-\d+\.\d+\-Setup\.exe)$/i,
	},
	version: '{version}.0',
});
