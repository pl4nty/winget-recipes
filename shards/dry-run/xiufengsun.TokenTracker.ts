export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiufengsun',
		repo: 'TokenTracker',
	},
	urls: [
		{
			url: 'https://github.com/xiufengsun/TokenTracker/releases/download/v{version}/TokenTracker-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
