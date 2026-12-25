export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SKAARHOJ',
		repo: 'skaarhoj-updater-releases',
	},
	urls: [
		'https://github.com/SKAARHOJ/skaarhoj-updater-releases/releases/download/v{version}/SKAARHOJUpdater.exe',
	],
});
