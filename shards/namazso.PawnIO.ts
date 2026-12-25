export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'namazso',
		repo: 'PawnIO.Setup',
	},
	urls: [
		{
			url: 'https://github.com/namazso/PawnIO.Setup/releases/download/{version}/PawnIO_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/namazso/PawnIO.Setup/releases/download/{version}/PawnIO_setup.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
