export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/remote/upload.html',
		regex: /\/download\/UploadRemote_(?<version>\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/UploadRemote_{version}-win-x64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ntwind.com/remote/upload/what-is-new.html',
	},
});
