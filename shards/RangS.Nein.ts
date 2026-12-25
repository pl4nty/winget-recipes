export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RangS-1',
		repo: 'Nein',
	},
	urls: [
		{
			url: 'https://github.com/RangS-1/Nein/releases/download/v{version}/nein.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
