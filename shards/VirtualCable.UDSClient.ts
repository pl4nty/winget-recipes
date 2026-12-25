export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://images.udsenterprise.com/client/UDSClientSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://images.udsenterprise.com/client/UDSClientSetup.exe',
		header: 'etag',
	},
});
