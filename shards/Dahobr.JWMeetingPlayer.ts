export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dahobr',
		repo: 'jw-meeting-player',
	},
	urls: [
		'https://github.com/Dahobr/jw-meeting-player/releases/download/{github.rawTag}/jw-meeting-player-Setup-{version}.exe',
	],
});
