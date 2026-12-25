export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wakatime',
		repo: 'desktop-wakatime',
	},
	version: '{version|+|.}',
	urls: [
		{
			url: 'https://github.com/wakatime/desktop-wakatime/releases/download/{github.rawTag}/wakatime-win32-ia32.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/wakatime/desktop-wakatime/releases/download/{github.rawTag}/wakatime-win32-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/wakatime/desktop-wakatime/releases/download/{github.rawTag}/wakatime-win32-arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
