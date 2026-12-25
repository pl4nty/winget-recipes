export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IgorMundstein',
		repo: 'WinMemoryCleaner',
	},
	urls: [
		{
			url: 'https://github.com/IgorMundstein/WinMemoryCleaner/releases/download/{github.rawTag}/WinMemoryCleaner.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
