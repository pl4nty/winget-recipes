export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jpassing',
		repo: 'elevate',
	},
	urls: [
		{
			url: 'https://github.com/jpassing/elevate/releases/download/{github.rawTag}/elevate.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['bin/x64/Release/Elevate.exe'],
		},
		{
			url: 'https://github.com/jpassing/elevate/releases/download/{github.rawTag}/elevate.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['bin/x86/Release/Elevate.exe'],
		},
	],
});
