export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'recherchesolutions',
		repo: 'mdreader',
	},
	urls: [
		{
			url: 'https://github.com/recherchesolutions/mdreader/releases/download/v{version}/mdreader-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
