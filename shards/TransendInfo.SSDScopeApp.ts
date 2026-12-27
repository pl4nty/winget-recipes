export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://us.transcend-info.com/support/software/ssd-scope',
		regex: /WINDOWS<\/p>\s*<p>Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://cdn.transcend-info.com/files/special/SSDScopeApp_Win_v{version}_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.transcend-info.com/Support/Software-10/#WhatsNew',
	},
});
