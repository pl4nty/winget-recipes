export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.bitdefender.com/windows/bp/agent/en-us/bitdefender_online.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.bitdefender.com/windows/bp/agent/en-us/bitdefender_online.exe',
		header: 'etag',
	},
});
