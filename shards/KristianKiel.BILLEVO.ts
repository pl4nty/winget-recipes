export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://downloads.billevo.de/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://billevo.de/updates',
	},
});
