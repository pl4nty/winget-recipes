export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://rinnovofirma.infocert.it/infocertsign/download/win32/latest',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://rinnovofirma.infocert.it/infocertsign/download/win32/latest',
		header: 'etag',
	},
	replace: true,
});
