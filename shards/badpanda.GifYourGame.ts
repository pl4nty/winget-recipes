export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.gifyourgame.com/app/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.gifyourgame.com/',
	},
});
