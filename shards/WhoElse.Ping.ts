export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.ping.tm/Ping%20Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.ping.tm/Ping%20Setup.exe',
		header: 'etag',
	},
	replace: true,
});
