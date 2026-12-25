export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.softros.com/LogonExpertServerSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.softros.com/LogonExpertServerSetup.exe',
		header: 'etag',
	},
	replace: true,
});
