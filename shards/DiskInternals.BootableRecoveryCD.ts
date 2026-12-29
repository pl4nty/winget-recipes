export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://eu.diskinternals.com/download/Boot_CD.exe'],
	state: {
		source: 'response-header',
		url: 'https://eu.diskinternals.com/download/Boot_CD.exe',
		header: 'etag',
	},
	replace: true,
});
