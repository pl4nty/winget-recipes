export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/download-all.html',
		regex: /DesktopRemote_(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://www.ntwind.com/download/DesktopRemote_{version}-win-x64.exe'],
	releaseNotes: { releaseNotesUrl: 'https://www.ntwind.com/remote/desktop/what-is-new.html' },
});
