export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://buildserver.futureglobe.de/ActiveChart/ActiveChartSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://buildserver.futureglobe.de/ActiveChart/ActiveChartSetup.exe',
		header: 'etag',
	},
	replace: true,
});
