export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.esbconsult.com/esbcalc/esbunitconv.htm',
		regex: /&trade;\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.esbconsult.com/esbunitconv.zip'],
});
