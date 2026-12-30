export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.info.apple.com/Mac_OS_X/041-0257.20120611.MkI85/AirPortSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.info.apple.com/Mac_OS_X/041-0257.20120611.MkI85/AirPortSetup.exe',
		header: 'etag',
	},
});
