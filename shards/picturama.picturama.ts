export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'picturama',
		repo: 'picturama',
		method: 'api-latest',
		assetRegex: /^Picturama\.Setup\.\d+(?:\.\d+)+\.exe$/i,
	},
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{github.rawTag}',
	},
});
