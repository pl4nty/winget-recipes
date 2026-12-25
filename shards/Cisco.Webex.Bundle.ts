export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://binaries.webex.com/Webex-Desktop-Windows-x64-Combined-Gold/WebexBundle.msi'],
	state: {
		source: 'response-header',
		url: 'https://binaries.webex.com/Webex-Desktop-Windows-x64-Combined-Gold/WebexBundle.msi',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://help.webex.com/en-us/article/mqkve8/Webex-App-%7C-Release-notes',
	},
});
