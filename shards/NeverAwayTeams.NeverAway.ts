export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Neverawayteams',
		repo: 'NeverAway-releases',
	},
	urls: [
		{
			url: 'https://github.com/Neverawayteams/NeverAway-releases/releases/download/{github.rawTag}/Helper-{version}.zip',
			nestedInstallerMatches: ['Helper.exe'],
		},
	],
});
