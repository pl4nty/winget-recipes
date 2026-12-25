export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Alonera',
		repo: 'Aevum',
	},
	urls: [
		{
			url: 'https://github.com/Alonera/Aevum/releases/download/{github.rawTag}/Aevum-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
