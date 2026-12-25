export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://files.vrdesktop.net/files/VirtualDesktop.Streamer.Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://files.vrdesktop.net/files/VirtualDesktop.Streamer.Setup.exe',
		header: 'etag',
	},
	replace: true,
});
