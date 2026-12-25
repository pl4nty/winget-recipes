export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tlopo.com/',
		regex: /TLOPO_win64_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://download.tlopo.com/TLOPO_win64_setup_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://tlopo.com/releases/',
	},
});
