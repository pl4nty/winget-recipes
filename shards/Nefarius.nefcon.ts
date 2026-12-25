export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nefarius',
		repo: 'nefcon',
	},
	urls: [
		{
			url: 'https://github.com/nefarius/nefcon/releases/download/{github.rawTag}/nefcon_v{version}.zip',
			overrides: {
				Architecture: 'arm64',
			},
			nestedInstallerMatches: ['ARM64/nefconc.exe', 'ARM64/nefconw.exe'],
		},
		{
			url: 'https://github.com/nefarius/nefcon/releases/download/{github.rawTag}/nefcon_v{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['x64/nefconc.exe', 'x64/nefconw.exe'],
		},
		{
			url: 'https://github.com/nefarius/nefcon/releases/download/{github.rawTag}/nefcon_v{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['x86/nefconc.exe', 'x86/nefconw.exe'],
		},
	],
});
