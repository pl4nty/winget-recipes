export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arrow2nd',
		repo: 'tokumei-player-pp',
	},
	urls: [
		'https://github.com/arrow2nd/tokumei-player-pp/releases/download/{github.rawTag}/tokumei-player-pp-{version}.exe',
	],
});
