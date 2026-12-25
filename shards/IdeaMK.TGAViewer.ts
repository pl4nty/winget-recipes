export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tgaviewer.com/',
		regex: /TGA Viewer (\d+(?:\.\d+)+)/i,
	},
	version: '{version}.0.0',
	urls: ['https://tgaviewer.com/tgaviewersetup.exe'],
});
