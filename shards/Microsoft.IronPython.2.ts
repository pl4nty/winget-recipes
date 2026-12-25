export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IronLanguages',
		repo: 'ironpython2',
		method: 'api-latest',
		assetRegex: /^(?:IronPython\-\d+\.\d+\.\d+\.msi)$/i,
	},
	version: {
		source: 'display',
	},
});
