export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}.0',
	pageMatch: {
		url: 'http://www.mathgv.com/download.html',
		regex: /MathGV(\d+(?:_\d+)+)_Setup\.msi/i,
	},
	urls: ['http://www.mathgv.com/dfiles/MathGV{version}_Setup.msi'],
});
