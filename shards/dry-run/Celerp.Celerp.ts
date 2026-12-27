export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'celerp',
		repo: 'celerp',
	},
	urls: [
		{
			url: 'https://github.com/celerp/celerp/releases/download/v{version}/Celerp-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
