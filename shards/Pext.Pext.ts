export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Pext',
		repo: 'Pext',
	},
	urls: [
		{
			url: 'https://github.com/Pext/Pext/releases/download/v{version}/Pext.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
