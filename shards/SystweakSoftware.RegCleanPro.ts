export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.systweak.com/setups/baps/rcpg_systweak-default.exe?of=rcpg.exe'],
	state: {
		source: 'response-header',
		url: 'https://cdn.systweak.com/setups/baps/rcpg_systweak-default.exe?of=rcpg.exe',
		header: 'etag',
	},
	replace: true,
});
