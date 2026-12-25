export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://ledgersprout.superdavelab.com/downloads/electron/version.json',
		path: 'version',
	},
	urls: [
		'https://ledgersprout.superdavelab.com/downloads/electron/LedgerSprout.Setup.{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://ledgersprout.superdavelab.com/',
	},
});
