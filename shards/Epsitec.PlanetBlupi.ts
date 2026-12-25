export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blupi-games',
		repo: 'planetblupi-dev',
	},
	urls: [
		'https://github.com/blupi-games/planetblupi-dev/releases/download/{github.rawTag}/planetblupi-{version}.exe',
	],
});
