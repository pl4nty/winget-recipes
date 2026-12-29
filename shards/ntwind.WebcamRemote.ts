export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/remote/webcam.html',
		regex: /WebcamRemote_(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/WebcamRemote_{version}-win-x64.exe'],
	releaseNotes: { releaseNotesUrl: 'https://www.ntwind.com/remote/webcam/what-is-new.html' },
});
