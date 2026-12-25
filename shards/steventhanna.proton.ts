export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'steventhanna',
		repo: 'proton',
		method: 'api-latest',
		assetRegex: /^Proton\.Setup\..*\.exe$/i,
	},
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{github.rawTag}',
	},
});
