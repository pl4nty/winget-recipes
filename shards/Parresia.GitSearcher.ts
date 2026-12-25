export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elguala9',
		repo: 'GitSearcher',
	},
	urls: [
		{
			url: 'https://github.com/elguala9/GitSearcher/releases/download/v{version}/GitSearcher-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
