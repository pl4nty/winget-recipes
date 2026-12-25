export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://lee-soft.com/bin/vipad-open-source-desktop-launcher-20044e.exe'],
	state: {
		source: 'response-header',
		url: 'https://lee-soft.com/bin/vipad-open-source-desktop-launcher-20044e.exe',
		header: 'etag',
	},
	replace: true,
});
