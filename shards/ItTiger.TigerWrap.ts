export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rkozlowski',
		repo: 'TigerWrap',
	},
	urls: [
		{
			url: 'https://github.com/rkozlowski/TigerWrap/releases/download/{github.rawTag}/TigerWrapSetup_{version|.|_}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
