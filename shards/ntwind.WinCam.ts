export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/software/wincam.html',
		regex: /\/download\/WinCam_(?<version>\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/WinCam_{version}-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ntwind.com/software/wincam/what-is-new.html',
	},
});
