export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.syntrosend.workers.dev/windows'],
		regex:
			/\/releases\/download\/v(?<version>\d+(?:\.\d+)+)\/SyntroSend_\k<version>_x64-setup\.exe/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://syntrosend-app.web.app/changelog',
	},
});
