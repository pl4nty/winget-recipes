export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gibbed',
		repo: 'SteamAchievementManager',
	},
	urls: [
		'https://github.com/gibbed/SteamAchievementManager/releases/download/{github.rawTag}/SteamAchievementManager-{version}.zip',
	],
});
