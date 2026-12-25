export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://psdviewer.org/',
		regex: /FREE PSD Viewer (\d+(?:\.\d+)+)</i,
	},
	version: '{version}.0.0',
	urls: ['https://psdviewer.org/psdviewersetup.exe'],
});
