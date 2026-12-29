export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'etternagame',
		repo: 'etterna',
	},
	urls: [
		{
			url: 'https://github.com/etternagame/etterna/releases/download/v{version}/Etterna-{version}-win64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
