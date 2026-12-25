export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zephiowl',
		repo: 'Affirmation-Requester',
	},
	urls: [
		{
			url: 'https://github.com/zephiowl/Affirmation-Requester/releases/download/{github.rawTag}/AfformationRequester.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
