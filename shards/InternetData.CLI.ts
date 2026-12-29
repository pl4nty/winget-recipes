export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'internetdata',
		repo: 'cli',
	},
	urls: [
		'https://github.com/internetdata/cli/releases/download/v{version}/internetdata_{version}_windows_386.zip',
		'https://github.com/internetdata/cli/releases/download/v{version}/internetdata_{version}_windows_amd64.zip',
		'https://github.com/internetdata/cli/releases/download/v{version}/internetdata_{version}_windows_arm64.zip',
	],
});
