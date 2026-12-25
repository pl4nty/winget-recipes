export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'databricks',
		repo: 'cli',
	},
	urls: [
		'https://github.com/databricks/cli/releases/download/v{version}/databricks_cli_{version}_windows_amd64.zip',
		'https://github.com/databricks/cli/releases/download/v{version}/databricks_cli_{version}_windows_arm64.zip',
	],
});
