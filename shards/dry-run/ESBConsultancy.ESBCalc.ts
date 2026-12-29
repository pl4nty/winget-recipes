export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.esbconsult.com/esbcalc/esbcalc.htm',
		regex: /&trade;\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.esbconsult.com/esbcalc.zip'],
});
