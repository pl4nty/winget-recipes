export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snk-khoa-trinh',
		repo: 'PixelShell',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/snk-khoa-trinh/PixelShell/releases/download/{github.rawTag}/pixel-shell-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
