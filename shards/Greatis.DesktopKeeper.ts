export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.greatis.com/DesktopKeeper410b.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.greatis.com/DesktopKeeper410b.exe',
		header: 'etag',
	},
	replace: true,
});
