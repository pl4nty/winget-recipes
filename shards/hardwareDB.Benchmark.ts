export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://static.hardwaredb.net/download/hardwareDB_Benchmark.exe'],
	state: {
		source: 'response-header',
		url: 'https://static.hardwaredb.net/download/hardwareDB_Benchmark.exe',
		header: 'etag',
	},
	replace: true,
});
