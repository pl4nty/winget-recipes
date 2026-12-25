export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://down.360safe.com/pcnewapp/360FileSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://down.360safe.com/pcnewapp/360FileSetup.exe',
		header: 'content-length',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://bbs.360.cn/thread-16040300-1-1.html',
	},
	replace: true,
});
