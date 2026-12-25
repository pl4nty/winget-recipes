export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CalemYoung',
		repo: 'Dash',
	},
	urls: [
		{
			url: 'https://github.com/CalemYoung/Dash/releases/download/{github.rawTag}/DashSetup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
