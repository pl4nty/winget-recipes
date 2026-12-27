export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://api.beeper.com/desktop/update-feed/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://beeper.notion.site',
	},
});
