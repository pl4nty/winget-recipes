export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gu-sean',
		repo: 'Time-Manager',
	},
	urls: [
		{
			url: 'https://github.com/gu-sean/Time-Manager/releases/download/{github.rawTag}/TimeManager-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
