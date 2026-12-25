export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Walkoud',
		repo: 'Palisades',
	},
	urls: [
		{
			url: 'https://github.com/Walkoud/Palisades/releases/download/v{version}/Palisades_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
