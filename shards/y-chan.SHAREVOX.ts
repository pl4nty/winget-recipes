export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SHAREVOX',
		repo: 'sharevox',
	},
	urls: [
		{
			url: 'https://github.com/SHAREVOX/sharevox/releases/download/{github.rawTag}/sharevox-windows-directml-{version}.zip',
			nestedInstallerMatches: ['SHAREVOX/SHAREVOX.exe'],
		},
	],
});
