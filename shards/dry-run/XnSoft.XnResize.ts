export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.xnview.com/old_versions/XnResize/',
		regex: /XnResize-(\d+(?:\.\d+)+)\.0-win-x64\.exe/i,
	},
	urls: ['https://download.xnview.com/old_versions/XnResize/XnResize-{version}.0-win-x64.exe'],
});
