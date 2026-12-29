export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://eu.diskinternals.com/download/zip_repair.exe'],
	state: {
		source: 'response-header',
		url: 'https://eu.diskinternals.com/download/zip_repair.exe',
		header: 'etag',
	},
	replace: true,
});
