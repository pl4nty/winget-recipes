export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ccseer',
		repo: 'PinStack',
	},
	urls: [
		{
			url: 'https://github.com/ccseer/PinStack/releases/download/{github.rawTag}/PinStack-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
