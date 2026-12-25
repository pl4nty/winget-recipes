export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mymonero',
		repo: 'mymonero-app-js',
	},
	urls: [
		{
			url: 'https://github.com/mymonero/mymonero-app-js/releases/download/{github.rawTag}/MyMonero-Setup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
