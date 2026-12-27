export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mattlin1-code',
		repo: 'PingAlert',
	},
	urls: [
		{
			url: 'https://github.com/mattlin1-code/PingAlert/releases/download/v{version}/PingAlert-{version}-winget-x64.zip',
			nestedInstallerMatches: ['pingalert.exe'],
		},
	],
});
