export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mattlin1-code',
		repo: 'CPUAlert',
	},
	urls: [
		{
			url: 'https://github.com/mattlin1-code/CPUAlert/releases/download/v{version}/CPUAlert-{version}-winget-x64.zip',
			nestedInstallerMatches: ['cpualert.exe'],
		},
	],
});
