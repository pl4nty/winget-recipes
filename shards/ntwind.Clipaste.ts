export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/cross-platform/clipaste.html',
		regex: /\/download\/Clipaste_(?<version>\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/Clipaste_{version}-win-x64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ntwind.com/cross-platform/clipaste/what-is-new.html',
	},
});
