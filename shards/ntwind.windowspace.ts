export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/software/windowspace.html',
		regex: /WindowSpace_(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/WindowSpace_{version}-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ntwind.com/software/windowspace/what-is-new.html',
	},
});
