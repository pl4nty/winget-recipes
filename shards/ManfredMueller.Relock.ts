export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manfred-mueller',
		repo: 'Relock',
	},
	urls: [
		{
			url: 'https://github.com/manfred-mueller/Relock/releases/download/{github.rawTag}/Relock.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
