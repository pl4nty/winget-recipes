export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://buildserver.futureglobe.de/Gibu/GibuSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://buildserver.futureglobe.de/Gibu/GibuSetup.exe',
		header: 'etag',
	},
	replace: true,
});
