export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'phantasmat2018',
		repo: 'capy-bro',
	},
	urls: [
		{
			url: 'https://github.com/phantasmat2018/capy-bro/releases/download/v{version}/CapyBro-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
