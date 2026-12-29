export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.esbconsult.com/esbcalc/esbunitconvpro.htm',
		regex: /\s*Pro\s*Trial\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.esbconsult.com/esbunitconvpro.zip'],
});
