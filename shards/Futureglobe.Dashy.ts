export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://buildserver.futureglobe.de/Dashy/DashySetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://buildserver.futureglobe.de/Dashy/DashySetup.exe',
		header: 'etag',
	},
	replace: true,
});
