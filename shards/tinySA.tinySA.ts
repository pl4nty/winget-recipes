export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['http://dfu.tinydevices.org/tinySA/Windows/tinySA-App.exe'],
	state: {
		source: 'response-header',
		url: 'http://dfu.tinydevices.org/tinySA/Windows/tinySA-App.exe',
		header: 'etag',
	},
	replace: true,
});
