export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://griddock.superdavelab.com/downloads/electron/version.json',
		path: 'version',
	},
	urls: ['https://griddock.superdavelab.com/downloads/electron/GridDock.Setup.{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://griddock.superdavelab.com/',
	},
});
