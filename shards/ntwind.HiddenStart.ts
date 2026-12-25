export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/software/hstart.html',
		regex: /Hstart_(?<version>\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://hstart.s3.amazonaws.com/Hstart_{version}-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ntwind.com/software/hstart/what-is-new.html',
	},
});
