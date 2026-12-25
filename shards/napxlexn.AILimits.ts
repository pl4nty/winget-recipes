export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'napxlexn',
		repo: 'ailimits',
	},
	urls: [
		{
			url: 'https://github.com/napxlexn/ailimits/releases/download/v{version}/AiLimits-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
