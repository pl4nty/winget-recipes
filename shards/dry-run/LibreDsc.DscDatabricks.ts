export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LibreDsc',
		repo: 'dsc-databricks',
	},
	urls: [
		'https://github.com/LibreDsc/dsc-databricks/releases/download/{github.rawTag}/dsc_databricks_{version}_windows_amd64.zip',
		'https://github.com/LibreDsc/dsc-databricks/releases/download/{github.rawTag}/dsc_databricks_{version}_windows_arm64.zip',
	],
});
