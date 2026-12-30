export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ossianericson',
		repo: 'netsentinel',
	},
	urls: [
		{
			url: 'https://github.com/ossianericson/netsentinel/releases/download/v{version}/NetSentinel-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
