export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mattlin1-code',
		repo: 'PortAlert',
	},
	urls: [
		{
			url: 'https://github.com/mattlin1-code/PortAlert/releases/download/v{version}/PortAlert-{version}-winget-x64.zip',
			nestedInstallerMatches: ['portalert.exe'],
		},
	],
});
