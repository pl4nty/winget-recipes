export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lx-s',
		repo: 'WinMute',
	},
	urls: [
		{
			url: 'https://github.com/lx-s/WinMute/releases/download/{github.rawTag}/WinMute-{version}-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
