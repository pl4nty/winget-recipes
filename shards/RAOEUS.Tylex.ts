export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RAOEUS',
		repo: 'tylex-windows',
	},
	urls: [
		{
			url: 'https://github.com/RAOEUS/tylex-windows/releases/download/{github.rawTag}/Tylex-Setup-v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
