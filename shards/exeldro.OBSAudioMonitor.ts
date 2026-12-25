export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'exeldro',
		repo: 'obs-audio-monitor',
	},
	urls: [
		'https://github.com/exeldro/obs-audio-monitor/releases/download/{github.rawTag}/audio-monitor-{version}-windows-installer.exe',
	],
});
