export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LiveSplit',
		repo: 'LiveSplit',
	},
	urls: [
		{
			url: 'https://github.com/LiveSplit/LiveSplit/releases/download/{github.rawTag}/LiveSplit_{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
