export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siddharth-1118',
		repo: 'vss-language',
	},
	urls: [
		{
			url: 'https://github.com/siddharth-1118/vss-language/releases/download/v{version}/VSS-{version}-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
