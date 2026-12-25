export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.stardock.us/downloads/public/software/start/Start11_setup_sd.exe'],
	state: {
		source: 'response-header',
		url: 'https://cdn.stardock.us/downloads/public/software/start/Start11_setup_sd.exe',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.stardock.com/products/start11/history',
	},
	replace: true,
});
