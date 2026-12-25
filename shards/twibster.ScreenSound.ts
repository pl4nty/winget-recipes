export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'twibster',
		repo: 'ScreenSound',
	},
	urls: [
		{
			url: 'https://github.com/twibster/ScreenSound/releases/download/v{version}/ScreenSound-Setup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
