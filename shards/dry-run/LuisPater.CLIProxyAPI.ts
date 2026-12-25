export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'router-for-me',
		repo: 'CLIProxyAPI',
	},
	urls: [
		'https://github.com/router-for-me/CLIProxyAPI/releases/download/v{version}/CLIProxyAPI_{version}_windows_amd64.zip',
	],
});
