export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.stardock.us/downloads/public/software/fences/Fences4_setup_sd.exe'],
	state: {
		source: 'response-header',
		url: 'https://cdn.stardock.us/downloads/public/software/fences/Fences4_setup_sd.exe',
		header: 'last-modified',
	},
	replace: true,
});
