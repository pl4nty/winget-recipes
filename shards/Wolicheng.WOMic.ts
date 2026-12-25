export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wolicheng.com/womic/download.html',
		regex: /downloads\/WOMicClientSetup(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://wolicheng.com/womic/downloads/WOMicClientSetup{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://wolicheng.com/womic/download.html',
	},
});
