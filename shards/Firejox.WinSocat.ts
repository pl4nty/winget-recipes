export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'firejox',
		repo: 'WinSocat',
	},
	urls: [
		{
			url: 'https://github.com/firejox/WinSocat/releases/download/{github.rawTag}/winsocat-portable-arm64-{version}.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://github.com/firejox/WinSocat/releases/download/{github.rawTag}/winsocat-portable-x64-{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/firejox/WinSocat/releases/download/{github.rawTag}/winsocat-portable-x86-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
