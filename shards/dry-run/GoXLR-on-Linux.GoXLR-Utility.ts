export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GoXLR-on-Linux',
		repo: 'goxlr-utility',
	},
	urls: [
		{
			url: 'https://github.com/GoXLR-on-Linux/goxlr-utility/releases/download/v{version}/goxlr-utility-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
