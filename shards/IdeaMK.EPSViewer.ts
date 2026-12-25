export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://epsviewer.org/',
		regex: /<title>EPS Viewer - FREE EPS File Viewer (\d+(?:\.\d+)+)<\/title>/i,
	},
	version: '{version}.0.0',
	urls: ['https://epsviewer.org/epsviewersetup.exe'],
});
