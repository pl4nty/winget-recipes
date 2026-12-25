export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.lc-tech.com/productdemo/RP/RPDLXWIN.zip',
			nestedInstallerMatches: ['RPRO_'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.lc-tech.com/productdemo/RP/RPDLXWIN.zip',
		header: 'etag',
	},
	replace: true,
});
