export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://getnetworks.app/changelog/',
		regex: /-height:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://getnetworks.app/downloads/versions/{version}.0/NetWorks-Setup.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://getnetworks.app/changelog/',
	},
});
