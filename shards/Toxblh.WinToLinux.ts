export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Toxblh',
		repo: 'WinToLinux',
	},
	urls: [
		{
			url: 'https://github.com/Toxblh/WinToLinux/releases/download/{github.rawTag}/WinToLinux_x86.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
