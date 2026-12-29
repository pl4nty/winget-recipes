export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openmcdf',
		repo: 'openmcdf',
	},
	urls: [
		'https://github.com/openmcdf/openmcdf/releases/download/v{version}/StructuredStorageXplorer.zip',
	],
});
