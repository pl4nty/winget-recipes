export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ottomated',
		repo: 'CrewLink',
	},
	urls: [
		{
			url: 'https://github.com/ottomated/CrewLink/releases/download/{github.rawTag}/CrewLink-Setup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
