export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vulongvy',
		repo: 'LongATTest',
	},
	urls: [
		{
			url: 'https://github.com/vulongvy/LongATTest/releases/download/{github.rawTag}/LongATTest-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
