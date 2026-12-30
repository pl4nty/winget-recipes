export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://sm5bsz.com/linuxdsp/archive/setup-dll-05.exe'],
	state: {
		source: 'response-header',
		url: 'https://sm5bsz.com/linuxdsp/archive/setup-dll-05.exe',
		header: 'etag',
	},
	replace: true,
});
