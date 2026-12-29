export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'redis',
		repo: 'RedisInsight',
	},
	urls: [
		'https://github.com/redis/RedisInsight/releases/download/{version}/Redis-Insight-win-installer.exe',
	],
});
