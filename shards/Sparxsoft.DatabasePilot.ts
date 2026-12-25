export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://stdatabasepilotprod.blob.core.windows.net/public/releases.stable.json',
		path: 'Assets.0.Version',
	},
	version: '{version}.0',
	urls: [
		'https://stdatabasepilotprod.blob.core.windows.net/public/DatabasePilot-{packageVersion}-Setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.databasepilot.com/install',
	},
});
