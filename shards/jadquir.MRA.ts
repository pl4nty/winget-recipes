export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'Jadquir',
		repo: 'mra-files',
		method: 'api-sort',
		assetRegex: /^MRA_Setup(?:_x64)?\.msi$/i,
	},
});
