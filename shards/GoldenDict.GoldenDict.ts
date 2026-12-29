export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goldendict',
		repo: 'goldendict',
	},
	urls: [
		{
			url: 'https://github.com/goldendict/goldendict/releases/download/{github.rawTag}/GoldenDict-{version}-Install.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
