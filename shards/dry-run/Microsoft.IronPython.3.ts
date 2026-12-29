export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'IronLanguages',
		repo: 'ironpython3',
		method: 'api-latest',
		assetRegex: /^IronPython-[\d.]+\.msi$/i,
	},
});
