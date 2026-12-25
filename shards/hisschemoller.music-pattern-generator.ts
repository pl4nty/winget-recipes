export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hisschemoller',
		repo: 'music-pattern-generator',
	},
	urls: [
		{
			url: 'https://github.com/hisschemoller/music-pattern-generator/releases/download/{github.rawTag}/mpg_2_2_installer_win.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
