export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://serenescreen.com/download/MarineAquarium3.exe'],
	state: {
		source: 'response-header',
		url: 'https://serenescreen.com/download/MarineAquarium3.exe',
		header: 'etag',
	},
	replace: true,
});
