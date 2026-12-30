export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://dl.bandicam.com/codec/BDMPEG1SETUP.EXE'],
	state: {
		source: 'response-header',
		url: 'https://dl.bandicam.com/codec/BDMPEG1SETUP.EXE',
		header: 'etag',
	},
	replace: true,
});
