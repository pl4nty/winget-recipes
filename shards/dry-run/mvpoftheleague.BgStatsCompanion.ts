export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mvpoftheleague',
		repo: 'bgstats-companion',
	},
	urls: [
		'https://github.com/mvpoftheleague/bgstats-companion/releases/download/v{version}/BgStatsCompanion.exe',
	],
});
