export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GeekCornerGH',
		repo: 'threema-for-desktop',
	},
	urls: [
		{
			url: 'https://github.com/GeekCornerGH/threema-for-desktop/releases/download/{github.rawTag}/Threema-For-Desktop-setup-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
