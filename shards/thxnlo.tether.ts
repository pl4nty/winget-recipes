export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thxnlo',
		repo: 'tether',
	},
	urls: [
		{
			url: 'https://github.com/thxnlo/tether/releases/download/v{version}/tether.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
