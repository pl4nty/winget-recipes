export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://windv.mourek.cz/',
		regex: /download\/WinDV-(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['http://windv.mourek.cz/download/WinDV-{version}.zip'],
});
