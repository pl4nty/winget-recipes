export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jearry',
		repo: 'yyzTools',
	},
	urls: [
		{
			url: 'https://github.com/jearry/yyzTools/releases/download/v{version}/yyzTools-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
