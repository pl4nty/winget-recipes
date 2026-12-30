export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.sweetscape.com/010mem12.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.sweetscape.com/010mem12.exe',
		header: 'etag',
	},
	replace: true,
});
