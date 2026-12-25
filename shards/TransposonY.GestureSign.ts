export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TransposonY',
		repo: 'GestureSign',
	},
	urls: [
		{
			url: 'https://github.com/TransposonY/GestureSign/releases/download/{github.rawTag}/GestureSignSetup-{version}.0.0.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
