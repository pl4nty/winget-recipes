export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://stlviewer.org/',
		regex: /itemprop="softwareVersion" content="(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://stlviewer.org/download/stlviewersetup.exe'],
});
