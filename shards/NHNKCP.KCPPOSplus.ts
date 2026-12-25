export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://rl5gkllrg.toastcdn.net/cherryforce/static/setup/KCPPosplusSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://rl5gkllrg.toastcdn.net/cherryforce/static/setup/KCPPosplusSetup.exe',
		header: 'etag',
	},
	replace: true,
});
