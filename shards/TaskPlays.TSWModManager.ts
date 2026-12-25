export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://tsw-mod-manager.de/installer/tsw2/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://tsw-mod-manager.de/',
	},
});
