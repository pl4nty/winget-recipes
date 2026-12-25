export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'darkautism',
		repo: 'PS3TrophyIsGood',
	},
	urls: [
		{
			url: 'https://github.com/darkautism/PS3TrophyIsGood/releases/download/{github.rawTag}/PS3TrophyIsGood.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
