export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://eu.diskinternals.com/download/Access_Recovery.exe'],
	state: {
		source: 'response-header',
		url: 'https://eu.diskinternals.com/download/Access_Recovery.exe',
		header: 'etag',
	},
	replace: true,
});
