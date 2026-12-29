export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.esbconsult.com/esbcalc/esbdatecalcpro.htm',
		regex: /\s*Pro\s*Trial\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.esbconsult.com/esbdatecalcpro.zip'],
});
