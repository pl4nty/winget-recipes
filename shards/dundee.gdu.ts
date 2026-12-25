export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dundee',
		repo: 'gdu',
	},
	urls: [
		{
			url: 'https://github.com/dundee/gdu/releases/download/v{version}/gdu_windows_amd64.exe.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['gdu_windows_amd64.exe'],
		},
		{
			url: 'https://github.com/dundee/gdu/releases/download/v{version}/gdu_windows_arm64.exe.zip',
			overrides: {
				Architecture: 'arm64',
			},
			nestedInstallerMatches: ['gdu_windows_arm64.exe'],
		},
	],
});
