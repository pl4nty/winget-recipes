export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.dopdf.com/download/setup/dopdf-full-10.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.dopdf.com/download/setup/dopdf-full-10.exe',
		header: 'last-modified',
	},
	replace: true,
});
