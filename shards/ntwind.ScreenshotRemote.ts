export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/remote/screenshot.html',
		regex: /\/download\/ScreenshotRemote_(?<version>\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/ScreenshotRemote_{version}-win-x64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ntwind.com/remote/screenshot/what-is-new.html',
	},
});
