export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThioJoe',
		repo: 'YT-Spammer-Purge',
	},
	urls: [
		'https://github.com/ThioJoe/YT-Spammer-Purge/releases/download/{github.rawTag}/YTSpammerPurge.{version}.exe',
	],
});
