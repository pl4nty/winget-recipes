export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/pst-viewer/',
		regex: /Version<\/div><b>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://download.softorbits.com/files/PstViewer.exe'],
});
