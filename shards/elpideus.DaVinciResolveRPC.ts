export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elpideus',
		repo: 'DavinciResolveRPC',
	},
	urls: [
		{
			url: 'https://github.com/elpideus/DavinciResolveRPC/releases/download/{github.rawTag}/DaVinciResolveRPC-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
