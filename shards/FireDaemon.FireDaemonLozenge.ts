export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.firedaemon.com/firedaemon-lozenge',
		regex: /Version (\d+\.\d+\.\d+) 64-bit \/ x64 MSIX/i,
	},
	urls: [
		'https://download.firedaemon.com/FireDaemon-Lozenge/{version}/FireDaemon-Lozenge-{version}.0-x64.msixbundle',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.firedaemon.com/download-firedaemon-lozenge',
	},
});
